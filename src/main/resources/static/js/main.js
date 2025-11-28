function connect(event) {

	username = document.querySelector('#name').value.trim();

	if (username) {
		let usernamePage = document.getElementById("username-page");
		let chatPage = document.getElementById("chat-page");

		usernamePage.classList.add('hidden');
		chatPage.classList.remove('hidden');

		let socket = new SockJS('/ws');
		stompClient = Stomp.over(socket);

		stompClient.connect({}, onConnected, onError);
	}
	event.preventDefault();
}



function onConnected() {
	// Subscribe to the Public Topic 
	stompClient.subscribe('/topic/public', onMessageReceived);

	// Tell your username to the server 
	stompClient.send("/app/addUser",
		{},
		JSON.stringify({ sender: username, type: 'JOIN' })
	)

	let connectingElement = document.getElementById("connecting");
	connectingElement.classList.add('hidden');
}


function onError(error) {
	let connectingElement = document.getElementById("connecting");

	connectingElement.textContent = 'Could not connect to WebSocket server. Please refresh this page to try again!';
	connectingElement.style.color = 'red';
}


function sendMessage(event) {
	let messageInput = event.target["message"].value;
	let messageContent = messageInput.trim();

	if (messageContent && stompClient) {
		let chatMessage = {
			sender: username,
			content: messageInput,
			type: 'CHAT'
		};
		stompClient.send("/app/sendMessage", {}, JSON.stringify(chatMessage));
		messageInput.value = '';
	}
	
	document.getElementById("messageForm").reset();
	event.preventDefault();
}

function onMessageReceived(message) {
	let messages = document.getElementById('messageArea');
	let li = document.createElement('li');

	let messageToShow = "";
	let messageJson = JSON.parse(message.body);
	switch (messageJson.type) {
		case 'JOIN': messageToShow = `${messageJson.sender} se ha unido al chat`;
			break;
		case 'CHAT': messageToShow = `${messageJson.sender}: ${messageJson.content}`;
			break;
		case 'LEAVE': messageToShow = `${messageJson.sender} ha dejado el chat`;
			break;
	}
	li.appendChild(document.createTextNode(messageToShow));
	messages.appendChild(li);
}

function initialize() {
	document.getElementById("usernameForm").addEventListener("submit", connect);
	document.getElementById("messageForm").addEventListener("submit", sendMessage);
}

initialize();