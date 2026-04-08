const socket = io()

const clientsTotal = document.getElementById('client-total')  // ✅ uncommented
const input = document.getElementById('message-input')
const sendBtn = document.getElementById('send-btn')
const chatBox = document.getElementById('chat-box')

// Update client count
socket.on('clients-total', (data) => {
    clientsTotal.innerText = `Total Clients: ${data}`   // ✅ only once
})

// Send on button click
sendBtn.addEventListener('click', sendMessage)

// Send on Enter key
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage()
})

function sendMessage() {
    const msg = input.value.trim()
    if (!msg) return
    socket.emit('message', msg)
    addMessage(msg, 'right')
    input.value = ''
}

// Receive messages
socket.on('chat-message', (data) => {
    addMessage(data, 'left')
})

function addMessage(msg, side) {
    const div = document.createElement('div')
    div.classList.add('message', side)
    div.textContent = msg
    chatBox.appendChild(div)
    chatBox.scrollTop = chatBox.scrollHeight
}