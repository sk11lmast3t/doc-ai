import "server-only"
import fs from "fs"
import path from "path"

const dataDir = path.join(process.cwd(), "data")
const dbFile = path.join(dataDir, "db.json")

type State = {
  documents: DocumentRow[]
  chats: ChatRow[]
  messages: MessageRow[]
}

let inMemory: State | null = null

function ensureDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

function loadState(): State {
  if (inMemory) return inMemory
  ensureDir()
  if (!fs.existsSync(dbFile)) {
    inMemory = { documents: [], chats: [], messages: [] }
    return inMemory
  }
  try {
    const raw = fs.readFileSync(dbFile, "utf8")
    const parsed = JSON.parse(raw)
    inMemory = {
      documents: parsed.documents || [],
      chats: parsed.chats || [],
      messages: parsed.messages || [],
    }
    return inMemory
  } catch {
    inMemory = { documents: [], chats: [], messages: [] }
    return inMemory
  }
}

function saveState() {
  if (!inMemory) return
  ensureDir()
  fs.writeFileSync(dbFile, JSON.stringify(inMemory, null, 2), "utf8")
}

export type DocumentRow = {
  id: number
  name: string
  path: string
  type: string
  size: number
  uploaded_at: number
  summary: string | null
}

export type ChatRow = { id: number; created_at: number }
export type MessageRow = { id: number; chat_id: number; role: "user"|"assistant"; content: string; created_at: number }

function nextId(items: { id: number }[]): number {
  return items.length === 0 ? 1 : Math.max(...items.map((i) => i.id)) + 1
}

export function insertDocument(doc: Omit<DocumentRow, "id">) {
  const state = loadState()
  const id = nextId(state.documents)
  const row: DocumentRow = { id, ...doc }
  state.documents.unshift(row)
  saveState()
  return id
}

export function listDocuments(): DocumentRow[] {
  const state = loadState()
  return [...state.documents].sort((a, b) => b.uploaded_at - a.uploaded_at)
}

export function getDocument(id: number): DocumentRow | undefined {
  const state = loadState()
  return state.documents.find((d) => d.id === id)
}

export function updateDocumentSummary(id: number, summary: string) {
  const state = loadState()
  const doc = state.documents.find((d) => d.id === id)
  if (doc) {
    doc.summary = summary
    saveState()
  }
}

export function createChat(): number {
  const state = loadState()
  const id = nextId(state.chats)
  state.chats.push({ id, created_at: Date.now() })
  saveState()
  return id
}

export function insertMessage(chatId: number, role: "user"|"assistant", content: string) {
  const state = loadState()
  const id = nextId(state.messages)
  state.messages.push({ id, chat_id: chatId, role, content, created_at: Date.now() })
  saveState()
}

export function listMessages(chatId: number): MessageRow[] {
  const state = loadState()
  return state.messages.filter((m) => m.chat_id === chatId).sort((a, b) => a.created_at - b.created_at)
}
