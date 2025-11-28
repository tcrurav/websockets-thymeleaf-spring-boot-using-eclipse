package com.tiburcio.websockets.dto;

import com.tiburcio.websockets.entities.MessageType;

public class ChatMessageDTO {
	private MessageType type;
	private String content;
	private String sender;

	public MessageType getType() {
		return type;
	}

	public void setType(MessageType type) {
		this.type = type;
	}

	public String getContent() {
		return content;
	}

	public void setContent(String content) {
		this.content = content;
	}

	public String getSender() {
		return sender;
	}

	public void setSender(String sender) {
		this.sender = sender;
	}

	public ChatMessageDTO(MessageType type, String content, String sender) {
		super();
		this.type = type;
		this.content = content;
		this.sender = sender;
	}

}
