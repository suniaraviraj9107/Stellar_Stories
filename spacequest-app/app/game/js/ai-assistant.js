class AIAssistant {
  constructor() {
    this.isOpen = false;
    this.chatHistory = [];
    this.isTyping = false;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadChatHistory();
    this.setupVoiceRecognition();
  }

  setupEventListeners() {
    // Modal open/close
    const aiBtn = document.getElementById("aiAssistant");
    const modal = document.getElementById("aiModal");
    const closeBtn = modal?.querySelector(".close");
    const sendBtn = document.getElementById("sendMessage");
    const aiMessage = document.getElementById("aiMessage");

    if (aiBtn) {
      aiBtn.addEventListener("click", () => this.openModal());
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeModal());
    }

    if (sendBtn) {
      sendBtn.addEventListener("click", () => this.sendMessage());
    }

    if (aiMessage) {
      aiMessage.addEventListener("keypress", (e) => {
        if (e.key === "Enter") this.sendMessage();
      });

      // Voice input button
      this.setupVoiceInput();
    }

    // Close modal on outside click
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.closeModal();
      });
    }
  }

  setupVoiceInput() {
    const voiceBtn = document.createElement("button");
    voiceBtn.innerHTML = "🎤";
    voiceBtn.className = "voice-btn";
    voiceBtn.addEventListener("click", () => this.toggleVoiceRecognition());

    const aiInput = document.querySelector(".ai-input");
    if (aiInput) {
      aiInput.style.position = "relative";
      aiInput.appendChild(voiceBtn);
    }
  }

  setupVoiceRecognition() {
    this.recognition = new (window.SpeechRecognition ||
      window.webkitSpeechRecognition)();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = "en-US";

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      document.getElementById("aiMessage").value = transcript;
    };

    this.recognition.onerror = (event) => {
      console.log("Speech recognition error:", event.error);
      this.addAIMessage(
        "I couldn't hear you clearly. Please try typing your message."
      );
    };
  }

  toggleVoiceRecognition() {
    if (this.recognition) {
      this.recognition.start();
      this.addAIMessage("🎤 I'm listening... Speak now!");
    }
  }

  openModal() {
    const modal = document.getElementById("aiModal");
    if (modal) {
      modal.style.display = "block";
      this.isOpen = true;
      document.getElementById("aiMessage").focus();

      // Welcome message if first time
      if (this.chatHistory.length === 0) {
        this.addWelcomeMessage();
      }
    }
  }

  closeModal() {
    const modal = document.getElementById("aiModal");
    if (modal) {
      modal.style.display = "none";
      this.isOpen = false;
    }
  }

  addWelcomeMessage() {
    const welcomeMessages = [
      "Hello Eco Warrior! I'm ECO-Bot, your AI guide. I can help you with game tips, environmental facts, and quest guidance! 🌍",
      "Welcome to SpaceQuest! I'm here to assist you on your journey to explore the cosmos. Ask me anything about the game or space science topics! �",
      "Greetings, space explorer! I'm COSMOS-Bot, ready to help you master SpaceQuest and learn about space science. What can I help you with today? �",
    ];

    const randomMessage =
      welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
    this.addAIMessage(randomMessage);
  }

  async sendMessage() {
    if (this.isTyping) return;

    const input = document.getElementById("aiMessage");
    const message = input.value.trim();

    if (!message) return;

    this.addUserMessage(message);
    input.value = "";
    this.isTyping = true;

    try {
      const response = await this.generateAIResponse(message);
      this.simulateTyping(response);
    } catch (error) {
      this.addAIMessage(
        "I apologize, but I'm having trouble connecting right now. Please try again later! 🔄"
      );
      this.isTyping = false;
    }
  }

  async generateAIResponse(userMessage) {
    // Simulate API call delay
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 2000)
    );

    const message = userMessage.toLowerCase();

    // Game-related queries
    if (
      message.includes("help") ||
      message.includes("how to") ||
      message.includes("tip")
    ) {
      return this.getGameHelp(message);
    }

    if (
      message.includes("water") ||
      message.includes("pipe") ||
      message.includes("leak")
    ) {
      return this.getWaterTopicResponse();
    }

    if (
      message.includes("waste") ||
      message.includes("recycle") ||
      message.includes("trash")
    ) {
      return this.getWasteTopicResponse();
    }

    if (
      message.includes("energy") ||
      message.includes("solar") ||
      message.includes("wind")
    ) {
      return this.getEnergyTopicResponse();
    }

    if (
      message.includes("climate") ||
      message.includes("carbon") ||
      message.includes("global warming")
    ) {
      return this.getClimateTopicResponse();
    }

    if (
      message.includes("point") ||
      message.includes("score") ||
      message.includes("rank")
    ) {
      return this.getProgressResponse();
    }

    if (
      message.includes("hello") ||
      message.includes("hi") ||
      message.includes("greeting")
    ) {
      return this.getGreetingResponse();
    }

    // Default environmental fact
    return this.getRandomEnvironmentalFact();
  }

  getGameHelp(message) {
    const helpTopics = {
      movement:
        "Use arrow keys ← → to move and Spacebar to jump. Press E to interact with objects! 🎮",
      points:
        "Earn points by completing levels, solving quizzes, and doing real-world tasks. Higher ranks unlock new features! ⭐",
      quests:
        "Visit the Quest Board for real-world missions. Take photos as proof to earn bonus points! 📸",
      ranking:
        "Ranks: Seedling (0), Tree Hugger (500), Eco Warrior (1500), Planet Guardian (3000), Earth Master (5000) points 🏆",
    };

    for (const [topic, response] of Object.entries(helpTopics)) {
      if (message.includes(topic)) {
        return response;
      }
    }

    return "I can help with: movement controls, earning points, completing quests, and ranking up. What specific help do you need? 💡";
  }

  getWaterTopicResponse() {
    const responses = [
      "💧 Water Conservation Tip: Fixing leaky pipes can save up to 20 liters of water daily! In the Water Temple, jump on leaking pipes to fix them.",
      "💧 Did you know? A 5-minute shower uses about 40 liters of water, while a bath uses 80 liters. Short showers save water!",
      "💧 In the Water Temple, look for dripping pipes. Each fixed pipe earns you 20 points. Watch out for water-wasting enemies!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  getWasteTopicResponse() {
    const responses = [
      "🗑️ Waste Management: Proper recycling reduces landfill waste. In Waste Forest, sort items into correct bins - plastic, paper, glass, organic!",
      "🗑️ Fact: Plastic takes 400 years to decompose! Recycling one plastic bottle saves enough energy to power a lightbulb for 6 hours.",
      "🗑️ Waste Forest challenge: Drag waste items to the correct bins. Green for organic, blue for paper, yellow for plastic, and brown for glass!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  getEnergyTopicResponse() {
    const responses = [
      "⚡ Renewable Energy: Solar, wind, and hydro power are sustainable alternatives to fossil fuels. Connect energy sources in Energy Mountain!",
      "⚡ Did you know? One wind turbine can power 500 homes! Renewable energy creates 3x more jobs than fossil fuels.",
      "⚡ Energy Mountain quest: Connect solar panels, wind turbines, and hydro dams to power the city. Avoid coal power plants!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  getClimateTopicResponse() {
    const responses = [
      "🌍 Climate Change: Global temperatures have risen 1°C since 1880. Small actions like planting trees help combat climate change!",
      "🌍 Fact: Transportation causes 14% of global emissions. Walking, biking, or public transport reduces your carbon footprint.",
      "🌍 In Climate City, reduce emissions by planting trees, using public transport, and promoting renewable energy!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  getProgressResponse() {
    const game = window.spaceQuestGame;
    if (game && game.player) {
      return `You have ${game.player.points} points and are at ${game.player.rank} rank. Keep completing quests to level up! 🎯`;
    }
    return "Earn points by completing levels and quests. Each rank unlocks new abilities and areas! 📈";
  }

  getGreetingResponse() {
    const greetings = [
      "Hello! Ready for some eco-adventures today? 🌟",
      "Hi there! What environmental topic shall we explore? 💚",
      "Greetings! How can I assist you in your SpaceQuest journey? �",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  getRandomEnvironmentalFact() {
    const facts = [
      "🌱 Fact: Planting one tree absorbs 48 pounds of CO2 per year!",
      "💡 Tip: Turning off lights when not in use can save 100kg of CO2 annually.",
      "🚲 Did you know? Biking 10km instead of driving saves 2kg of CO2 emissions!",
      "📱 Energy fact: Unplugging chargers saves enough energy to power 100,000 homes!",
      "🌊 Ocean fact: Recycling one aluminum can saves enough energy to run a TV for 3 hours!",
      "🛍️ Shopping tip: Using reusable bags saves 500 plastic bags per person yearly!",
    ];
    return facts[Math.floor(Math.random() * facts.length)];
  }

  simulateTyping(response) {
    const chat = document.getElementById("aiChat");
    const typingIndicator = document.createElement("div");
    typingIndicator.id = "typing-indicator";
    typingIndicator.className = "message ai-message";
    typingIndicator.innerHTML = `
            <div class="message-content">
                <span class="typing-dots">
                    <span>.</span><span>.</span><span>.</span>
                </span>
            </div>
        `;

    chat.appendChild(typingIndicator);
    chat.scrollTop = chat.scrollHeight;

    // Simulate typing delay
    const words = response.split(" ");
    let typedMessage = "";
    let wordIndex = 0;

    const typeNextWord = () => {
      if (wordIndex < words.length) {
        typedMessage += words[wordIndex] + " ";
        typingIndicator.querySelector(".message-content").innerHTML = `
                    <span class="message-text">${typedMessage}</span>
                    <span class="message-cursor">|</span>
                `;
        wordIndex++;

        const delay = Math.random() * 100 + 50; // Random typing speed
        setTimeout(typeNextWord, delay);
      } else {
        // Typing complete
        typingIndicator.remove();
        this.addAIMessage(response);
        this.isTyping = false;
      }
    };

    setTimeout(typeNextWord, 500);
  }

  addUserMessage(message) {
    this.addMessage(message, "user");
  }

  addAIMessage(message) {
    this.addMessage(message, "ai");

    // Optional: Add text-to-speech
    this.speakMessage(message);
  }

  addMessage(message, sender) {
    const chat = document.getElementById("aiChat");
    if (!chat) return;

    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `
            <div class="message-content">
                <span class="message-text">${message}</span>
                <span class="message-time">${this.getCurrentTime()}</span>
            </div>
        `;

    chat.appendChild(messageDiv);
    chat.scrollTop = chat.scrollHeight;

    // Save to history
    this.chatHistory.push({
      sender,
      message,
      time: new Date(),
      topic: this.detectTopic(message),
    });
    this.saveChatHistory();
  }

  detectTopic(message) {
    const topics = ["water", "waste", "energy", "climate", "game", "help"];
    for (const topic of topics) {
      if (message.toLowerCase().includes(topic)) {
        return topic;
      }
    }
    return "general";
  }

  speakMessage(message) {
    // Simple text-to-speech implementation
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance();
      speech.text = message.replace(/[^\w\s]|_/g, "").replace(/\s+/g, " ");
      speech.rate = 0.8;
      speech.pitch = 1;
      speech.volume = 0.7;

      // Only speak short messages
      if (message.length < 100) {
        window.speechSynthesis.speak(speech);
      }
    }
  }

  getCurrentTime() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  saveChatHistory() {
    // Keep only last 50 messages
    if (this.chatHistory.length > 50) {
      this.chatHistory = this.chatHistory.slice(-50);
    }
    localStorage.setItem("spacequest-ai-chat", JSON.stringify(this.chatHistory));
  }

  loadChatHistory() {
    try {
      const saved = localStorage.getItem("spacequest-ai-chat");
      if (saved) {
        this.chatHistory = JSON.parse(saved);

        // Reload last 10 messages
        const recentMessages = this.chatHistory.slice(-10);
        const chat = document.getElementById("aiChat");
        if (chat) {
          chat.innerHTML = "";
          recentMessages.forEach((msg) => {
            this.addMessage(msg.message, msg.sender);
          });
        }
      }
    } catch (error) {
      console.log("Error loading chat history:", error);
      this.chatHistory = [];
    }
  }

  provideGameHint(topic) {
    const hints = {
      water:
        "💧 Hint: Time your jumps carefully! Leaking pipes are usually near water puddles.",
      waste:
        "🗑️ Hint: Look at the waste item's color and shape to identify its type!",
      energy:
        "⚡ Hint: Connect renewable sources first! They give bonus points.",
      climate:
        "🌍 Hint: Focus on high-emission areas first for maximum impact!",
    };

    const hint =
      hints[topic] ||
      "💡 Explore carefully and don't rush! Each action helps the planet.";

    if (this.isOpen) {
      this.addAIMessage(hint);
    } else {
      this.openModal();
      setTimeout(() => {
        this.addAIMessage(hint);
      }, 500);
    }
  }

  clearChat() {
    this.chatHistory = [];
    const chat = document.getElementById("aiChat");
    if (chat) {
      chat.innerHTML = "";
    }
    localStorage.removeItem("spacequest-ai-chat");
    this.addWelcomeMessage();
  }

  // Method to handle specific game events
  onGameEvent(event, data) {
    switch (event) {
      case "level_complete":
        this.addAIMessage(
          `🎉 Congratulations on completing the level! You earned ${data.points} points!`
        );
        break;
      case "rank_up":
        this.addAIMessage(
          `🏆 Amazing! You've reached ${data.newRank} rank! Keep up the great work!`
        );
        break;
      case "task_completed":
        this.addAIMessage(
          `✅ Great job completing the "${data.taskName}" task! Every real-world action counts!`
        );
        break;
      case "quiz_perfect":
        this.addAIMessage(
          `🧠 Perfect score! You're an environmental expert! ${data.score}/100`
        );
        break;
    }
  }
}

// Global AI assistant instance
let aiAssistant;

document.addEventListener("DOMContentLoaded", function () {
  aiAssistant = new AIAssistant();
  window.aiAssistant = aiAssistant;
});
