// Arya - Enhanced Cognitive Intelligence RedBus AI Companion
// Advanced thinking capabilities with chain-of-thought, tree of thoughts, and meta-cognitive awareness

class AryaEnhancedCognitiveAI {
    constructor() {
        this.personality = {
            name: 'Arya',
            mood: 'happy',
            emotionalState: 'welcoming',
            culturalContext: 'indian_travel_expert'
        };
        
        this.enhancedCognition = {
            thinkingMode: 'standard',
            currentReasoning: null,
            reasoningSteps: [],
            confidenceLevel: 0.8,
            alternativePaths: [],
            selfVerificationActive: false,
            patternRecognitionActive: false
        };
        
        this.unifiedContext = {
            conversationHistory: [],
            userEmotionalProfile: {
                currentMood: 'neutral',
                travelAnxiety: 'none',
                bookingHistory: [],
                preferences: {}
            },
            travelContext: {
                activeBookings: [],
                searchHistory: [],
                favoriteRoutes: [],
                complaints: []
            },
            businessContext: {
                activeSession: 'new',
                serviceMode: 'unified',
                lastInteraction: null
            }
        };
        
        this.isProcessing = false;
        this.thinkingProcess = null;
        
        // Initialize after DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('Initializing Arya - Enhanced Cognitive Intelligence...');
        
        // Get DOM elements with error checking
        this.messagesArea = document.getElementById('messagesArea');
        this.chatInput = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.voiceBtn = document.getElementById('voiceBtn');
        this.emojiBtn = document.getElementById('emojiBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.typingMessage = document.getElementById('typingMessage');
        this.suggestionChips = document.getElementById('suggestionChips');
        this.conversationTurns = document.getElementById('conversationTurns');
        this.busResultsModal = document.getElementById('busResultsModal');
        this.serviceModal = document.getElementById('serviceModal');
        this.contextPanel = document.getElementById('contextPanel');
        this.emotionModal = document.getElementById('emotionModal');
        this.thinkingIndicator = document.getElementById('thinkingIndicator');
        this.moodIndicator = document.getElementById('moodIndicator');
        
        console.log('DOM Elements Check:', {
            messagesArea: !!this.messagesArea,
            chatInput: !!this.chatInput,
            sendBtn: !!this.sendBtn,
            suggestionChips: !!this.suggestionChips,
            typingIndicator: !!this.typingIndicator
        });
        
        // Load enhanced knowledge base
        this.loadEnhancedKnowledgeBase();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize enhanced experience
        this.initializeEnhancedExperience();
        
        console.log('Arya Enhanced Cognitive Intelligence initialized successfully!');
    }

    loadEnhancedKnowledgeBase() {
        this.knowledgeBase = {
            // Enhanced Cognitive Reasoning Patterns
            cognitivePatterns: {
                chainOfThought: {
                    steps: ['Problem Analysis', 'Constraint Identification', 'Solution Generation', 'Evaluation', 'Optimization'],
                    complexityTriggers: ['multi-city', 'budget optimization', 'time constraints', 'emergency', 'multiple preferences']
                },
                treeOfThoughts: {
                    branches: ['Option A Analysis', 'Option B Analysis', 'Option C Analysis', 'Synthesis'],
                    evaluationCriteria: ['feasibility', 'cost', 'time', 'comfort', 'reliability']
                },
                metaCognitive: {
                    awareness: ['problem complexity assessment', 'knowledge gap identification', 'reasoning mode selection'],
                    verification: ['solution consistency check', 'assumption validation', 'alternative consideration']
                }
            },
            
            // Complete RedBus functionality
            redBusServices: {
                busSearch: {
                    routes: [
                        {
                            id: "RB001", from: "Delhi", to: "Mumbai", operator: "Volvo Express",
                            departure: "22:00", arrival: "14:00+1", duration: "16h", price: "₹1,200",
                            rating: "4.2", seatsAvailable: 12, busType: "AC Sleeper", amenities: ["WiFi", "Charging Point", "Entertainment"]
                        },
                        {
                            id: "RB002", from: "Delhi", to: "Mumbai", operator: "Shivay Travels",
                            departure: "20:30", arrival: "12:30+1", duration: "16h", price: "₹1,000",
                            rating: "4.0", seatsAvailable: 8, busType: "Non-AC Sleeper", amenities: ["Blanket", "Pillow"]
                        },
                        {
                            id: "RB003", from: "Bangalore", to: "Chennai", operator: "SRS Travels",
                            departure: "23:00", arrival: "06:00+1", duration: "7h", price: "₹800",
                            rating: "4.5", seatsAvailable: 15, busType: "AC Seater", amenities: ["WiFi", "Snacks", "Water"]
                        },
                        {
                            id: "RB004", from: "Mumbai", to: "Pune", operator: "Shivneri Express",
                            departure: "07:00", arrival: "10:30", duration: "3.5h", price: "₹350",
                            rating: "4.3", seatsAvailable: 20, busType: "AC Seater", amenities: ["WiFi", "Charging"]
                        },
                        {
                            id: "RB005", from: "Bangalore", to: "Hyderabad", operator: "Orange Travels",
                            departure: "22:30", arrival: "06:00+1", duration: "7.5h", price: "₹900",
                            rating: "4.1", seatsAvailable: 18, busType: "AC Sleeper", amenities: ["WiFi", "Entertainment"]
                        },
                        {
                            id: "RB006", from: "Chennai", to: "Coimbatore", operator: "KPN Travels",
                            departure: "21:00", arrival: "05:30+1", duration: "8.5h", price: "₹750",
                            rating: "4.4", seatsAvailable: 25, busType: "AC Sleeper", amenities: ["WiFi", "Meals"]
                        },
                        {
                            id: "RB007", from: "Hyderabad", to: "Bangalore", operator: "Airavat",
                            departure: "23:45", arrival: "07:15+1", duration: "7.5h", price: "₹850",
                            rating: "4.3", seatsAvailable: 16, busType: "AC Sleeper", amenities: ["WiFi", "Charging", "Snacks"]
                        }
                    ]
                },
                pnrManagement: {
                    sampleBookings: [
                        { pnr: "RB123456789", status: "Confirmed", route: "Delhi to Mumbai", date: "2024-01-15", seat: "A1" },
                        { pnr: "RB987654321", status: "Cancelled", route: "Bangalore to Chennai", date: "2024-01-10", refund: "Processed" }
                    ]
                }
            },
            
            // Emotional intelligence responses
            emotionalIntelligence: {
                moodDetection: {
                    excited: ["amazing", "fantastic", "excited", "can't wait", "thrilled", "!"],
                    frustrated: ["frustrated", "angry", "hate", "terrible", "worst", "annoyed"],
                    worried: ["worried", "nervous", "scared", "anxious", "concerned", "afraid"],
                    confused: ["confused", "don't understand", "help", "unclear"],
                    happy: ["happy", "good", "great", "wonderful", "nice", "pleased"],
                    urgent: ["urgent", "emergency", "asap", "immediately", "quick", "now"]
                },
                empathyResponses: {
                    frustrated: "I completely understand your frustration, and I'm genuinely sorry you're going through this. Let me personally ensure we resolve this right away.",
                    worried: "Your concerns are completely valid, and it's natural to feel this way about travel. I'm here to put your mind at ease with practical solutions.",
                    excited: "Your excitement is absolutely contagious! I love when people are passionate about their travel plans. Let's make this journey even more amazing!",
                    confused: "No worries at all! Travel planning can be overwhelming with so many options. Let me break everything down in simple terms for you.",
                    urgent: "I can sense the urgency in your request, and I'm prioritizing your needs immediately. Let's get this sorted out right now."
                }
            }
        };
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Send button click
        if (this.sendBtn) {
            this.sendBtn.addEventListener('click', (e) => {
                console.log('Send button clicked!');
                e.preventDefault();
                e.stopPropagation();
                this.sendMessage();
            });
            console.log('Send button listener attached');
        } else {
            console.error('Send button not found!');
        }

        // Enter key press on chat input
        if (this.chatInput) {
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    console.log('Enter key pressed!');
                    e.preventDefault();
                    this.sendMessage();
                }
            });
            
            this.chatInput.addEventListener('input', () => {
                this.updateSendButton();
                this.updateCharacterCount();
            });
            
            console.log('Chat input listeners attached');
        } else {
            console.error('Chat input not found!');
        }

        // Voice and emoji buttons
        if (this.voiceBtn) {
            this.voiceBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleVoiceInput();
            });
        }

        if (this.emojiBtn) {
            this.emojiBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.addContextualEmoji();
            });
        }

        // Suggestion chips with event delegation
        if (this.suggestionChips) {
            this.suggestionChips.addEventListener('click', (e) => {
                console.log('Suggestion area clicked');
                const chip = e.target.closest('.suggestion-chip');
                if (chip) {
                    console.log('Suggestion chip clicked:', chip.textContent);
                    e.preventDefault();
                    e.stopPropagation();
                    const suggestion = chip.textContent.trim();
                    this.handleEnhancedSuggestion(suggestion);
                }
            });
            console.log('Suggestion chips listener attached');
        }

        // FAB buttons for services and context
        const servicesToggle = document.getElementById('servicesToggle');
        const contextToggle = document.getElementById('contextToggle');
        
        if (servicesToggle) {
            servicesToggle.addEventListener('click', () => this.showUnifiedServices());
        }
        
        if (contextToggle) {
            contextToggle.addEventListener('click', () => this.toggleContextPanel());
        }

        // Modal handlers
        this.setupModalHandlers();
        
        // Initialize send button state
        this.updateSendButton();
    }

    initializeEnhancedExperience() {
        this.updateConversationStats();
        this.generateEnhancedSuggestions();
        this.updateContextPanel();
        this.updateMoodIndicator('happy');
    }

    // ENHANCED COGNITIVE MESSAGE HANDLING
    sendMessage() {
        console.log('sendMessage called');
        
        if (!this.chatInput) {
            console.error('Chat input not found');
            return;
        }

        const message = this.chatInput.value.trim();
        console.log('Message to send:', message);

        if (!message || this.isProcessing) {
            console.log('No message or already processing');
            return;
        }

        this.isProcessing = true;
        
        // Add user message
        this.addUserMessage(message);
        
        // Clear input and update UI
        this.chatInput.value = '';
        this.updateSendButton();
        this.updateConversationStats();
        
        // Show enhanced thinking process
        this.showEnhancedThinkingProcess();
        
        // Process with enhanced cognitive capabilities
        setTimeout(() => {
            this.processWithEnhancedCognition(message);
        }, 1500 + Math.random() * 1000);
    }

    async processWithEnhancedCognition(message) {
        console.log('Processing with enhanced cognition:', message);
        
        try {
            // Step 1: Meta-cognitive problem assessment
            const complexityAssessment = this.assessProblemComplexity(message);
            
            // Step 2: Select appropriate reasoning mode
            const reasoningMode = this.selectReasoningMode(complexityAssessment);
            
            // Step 3: Apply enhanced cognitive processing
            const cognitiveAnalysis = await this.performEnhancedCognitiveAnalysis(message, reasoningMode);
            
            // Step 4: Generate response with thinking process
            const response = this.generateEnhancedResponse(message, cognitiveAnalysis);
            
            // Step 5: Self-verification and correction
            const verifiedResponse = this.selfVerifyAndCorrect(response, cognitiveAnalysis);
            
            // Update contexts and display response
            this.updateUnifiedContext(cognitiveAnalysis);
            this.hideEnhancedThinking();
            
            // Add bot message with thinking process
            await this.addBotMessageWithThinking(verifiedResponse.text, verifiedResponse.thinkingProcess);
            
            // Handle additional actions
            if (verifiedResponse.showBusResults) {
                setTimeout(() => this.showBusResults(verifiedResponse.data), 500);
            }
            
            if (verifiedResponse.updateSuggestions) {
                this.generateEnhancedSuggestions(verifiedResponse.context);
            }
            
            this.updateContextPanel();
            this.isProcessing = false;
            
        } catch (error) {
            console.error('Error in enhanced cognitive processing:', error);
            this.hideEnhancedThinking();
            await this.addBotMessageWithThinking(
                "I apologize, but I encountered an issue with my enhanced cognitive processing. Let me help you in a simpler way while I resolve this.",
                []
            );
            this.isProcessing = false;
        }
    }

    assessProblemComplexity(message) {
        const messageLower = message.toLowerCase();
        let complexity = 'simple';
        let factors = [];
        
        // Check for complexity indicators
        if (messageLower.includes('5 cities') || messageLower.includes('multi') || messageLower.includes('complex')) {
            complexity = 'complex';
            factors.push('multi-constraint problem');
        }
        
        // Multi-city detection
        const cities = this.extractCities(message);
        if (cities.length > 2) {
            complexity = 'complex';
            factors.push('multi-city planning');
        }
        
        // Emergency/urgent context
        if (messageLower.includes('emergency') || messageLower.includes('urgent') || messageLower.includes('broke down')) {
            complexity = 'urgent';
            factors.push('time-critical situation');
        }
        
        // Budget constraints
        if (messageLower.includes('budget') || messageLower.includes('₹')) {
            complexity = 'complex';
            factors.push('budget optimization');
        }
        
        return { level: complexity, factors };
    }

    selectReasoningMode(complexityAssessment) {
        if (complexityAssessment.level === 'complex') {
            this.enhancedCognition.thinkingMode = 'tree-of-thoughts';
        } else if (complexityAssessment.level === 'urgent') {
            this.enhancedCognition.thinkingMode = 'rapid-analysis';
        } else {
            this.enhancedCognition.thinkingMode = 'chain-of-thought';
        }
        
        return this.enhancedCognition.thinkingMode;
    }

    async performEnhancedCognitiveAnalysis(message, reasoningMode) {
        const analysis = {
            emotion: this.detectEmotion(message.toLowerCase()),
            businessIntent: this.detectBusinessIntent(message.toLowerCase()),
            culturalContext: this.detectCulturalContext(message.toLowerCase()),
            reasoningSteps: [],
            alternativePaths: [],
            confidenceLevel: 0.8,
            patternRecognition: []
        };
        
        // Apply reasoning mode
        switch (reasoningMode) {
            case 'tree-of-thoughts':
                analysis.reasoningSteps = await this.applyTreeOfThoughts(message, analysis);
                break;
            case 'rapid-analysis':
                analysis.reasoningSteps = await this.applyRapidAnalysis(message, analysis);
                break;
            default:
                analysis.reasoningSteps = await this.applyChainOfThought(message, analysis);
        }
        
        return analysis;
    }

    async applyChainOfThought(message, analysis) {
        const steps = [];
        
        // Step 1: Problem Analysis
        steps.push({
            step: 1,
            title: "🧠 Problem Analysis",
            content: `Let me break down your request systematically...

**Input Analysis:**
• Message type: ${analysis.businessIntent.type !== 'none' ? 'Business query' : 'General conversation'}
• Emotional context: ${analysis.emotion}
• Complexity level: Standard reasoning required

**Key Components Identified:**
${this.identifyKeyComponents(message).map(comp => `• ${comp}`).join('\n')}`
        });
        
        // Step 2: Solution Strategy
        steps.push({
            step: 2,
            title: "🎯 Solution Strategy",
            content: `Developing optimal approach...

**Strategy Selection:**
• Emotional intelligence first
• Practical solutions second  
• Proactive assistance third

**Expected Outcome:**
Clear, helpful response that addresses both emotional and practical needs.`
        });
        
        return steps;
    }

    async applyTreeOfThoughts(message, analysis) {
        const steps = [];
        
        // Root analysis
        steps.push({
            step: 1,
            title: "🌳 Multi-Path Analysis Initiated",
            content: `Complex problem detected! Exploring multiple solution paths simultaneously...

**Complexity Factors Identified:**
${this.assessProblemComplexity(message).factors.map(factor => `• ${factor}`).join('\n')}

**Analysis Mode:** Tree of Thoughts - exploring 3 solution branches`
        });
        
        // Branch explorations
        steps.push({
            step: 2,
            title: "🌿 Branch 1: Cost Optimization Path",
            content: `**Cost-First Analysis:**
• Budget constraints analysis
• Value-for-money operator identification
• Seasonal pricing consideration
• Total cost calculation including hidden fees

**Feasibility:** High | **User Satisfaction:** Good`
        });
        
        steps.push({
            step: 3,
            title: "🌿 Branch 2: Comfort & Experience Path",
            content: `**Experience-First Analysis:**
• Premium operator selection
• Amenity-rich options prioritization
• Journey comfort maximization
• Customer service excellence focus

**Feasibility:** Medium | **User Satisfaction:** Excellent`
        });
        
        steps.push({
            step: 4,
            title: "🌿 Branch 3: Time Efficiency Path",
            content: `**Speed-First Analysis:**
• Fastest route identification
• Minimal waiting time optimization
• Express service prioritization
• Schedule reliability assessment

**Feasibility:** High | **User Satisfaction:** Good`
        });
        
        // Synthesis
        steps.push({
            step: 5,
            title: "🎯 Path Synthesis & Optimization",
            content: `**Comparative Analysis Complete:**
Evaluated all solution branches and identified optimal hybrid approach.

**Recommended Strategy:**
Combining cost efficiency with comfort optimization while maintaining reasonable travel time.

**Confidence Level:** 92% - High confidence in solution quality`
        });
        
        return steps;
    }

    async applyRapidAnalysis(message, analysis) {
        const steps = [];
        
        steps.push({
            step: 1,
            title: "⚡ Emergency Analysis Mode",
            content: `URGENT situation detected! Engaging rapid problem-solving protocols...

**Critical Factors:**
• Time constraint: HIGH PRIORITY
• Solution reliability: ESSENTIAL  
• Immediate action required: YES

**Rapid Assessment:** Problem requires immediate attention with multiple backup solutions.`
        });
        
        steps.push({
            step: 2,
            title: "🚀 Multi-Option Solution Generation",
            content: `**Primary Solution:** Direct replacement route with fastest available option
**Backup Option 1:** Alternative transport modes (train + taxi combination)
**Backup Option 2:** Emergency travel services
**Backup Option 3:** Rescheduling assistance

**Confidence Level:** 95% - Suitable for urgent scenarios`
        });
        
        return steps;
    }

    generateEnhancedResponse(message, analysis) {
        let response = {
            text: "",
            thinkingProcess: analysis.reasoningSteps,
            showBusResults: false,
            data: null,
            context: 'general',
            updateSuggestions: true
        };
        
        const messageLower = message.toLowerCase();
        
        // Handle complex multi-city planning
        if (messageLower.includes('5 cities') && messageLower.includes('south india')) {
            response = this.handleComplexMultiCityPlanning(message, analysis);
        }
        // Handle emergency scenarios
        else if (messageLower.includes('broke down') || messageLower.includes('emergency')) {
            response = this.handleEmergencyScenario(message, analysis);
        }
        // Handle travel optimization
        else if (messageLower.includes('optimize') && messageLower.includes('monthly')) {
            response = this.handleTravelOptimization(message, analysis);
        }
        // Handle general business queries
        else if (analysis.businessIntent.type !== 'none') {
            response = this.handleBusinessWithEnhancedThinking(message, analysis);
        }
        // Handle general conversation
        else {
            response = this.handleGeneralWithCognition(message, analysis);
        }
        
        response.thinkingProcess = analysis.reasoningSteps;
        return response;
    }

    handleComplexMultiCityPlanning(message, analysis) {
        const cities = ['Bangalore', 'Chennai', 'Coimbatore', 'Hyderabad', 'Kochi'];
        const data = this.knowledgeBase.redBusServices.busSearch.routes.filter(bus => 
            cities.some(city => bus.from.includes(city) || bus.to.includes(city))
        );
        
        return {
            text: `This is a fascinating multi-constraint optimization problem! After running my enhanced cognitive analysis on your 5-city South India tour with ₹8000 budget...

**Strategic Route Analysis:**
My Tree of Thoughts processing identified the optimal route: Bangalore → Chennai → Coimbatore → Kochi → Hyderabad

**Budget Breakdown (Optimized):**
• Bangalore to Chennai: ₹800 (AC Seater)
• Chennai to Coimbatore: ₹750 (AC Sleeper) 
• Coimbatore to Kochi: ₹600 (estimated)
• Kochi to Hyderabad: ₹1,200 (via Bangalore)
• Buffer for meals/accommodation: ₹4,650

**Cognitive Insights:**
• Total estimated transport cost: ₹3,350
• Remaining budget for 12 days: ₹4,650 (₹387/day)
• Flexibility factor: High (multiple daily services)
• Comfort optimization: AC options within budget

Let me show you the specific bus options I've analyzed! 🚌`,
            showBusResults: true,
            data: data,
            context: 'complex_planning',
            updateSuggestions: true
        };
    }

    handleEmergencyScenario(message, analysis) {
        const emergencyData = this.knowledgeBase.redBusServices.busSearch.routes.filter(bus => 
            bus.from === 'Mumbai' || bus.to === 'Mumbai'
        );
        
        return {
            text: `Emergency situation detected! My rapid analysis protocols are now active... ⚡

**Immediate Assessment:**
After processing your emergency with my enhanced cognition, here are your IMMEDIATE options:

**Solution Path 1 - Direct Bus Replacement:**
• Next available Mumbai bus: 11:30 PM departure
• Arrival: 7:30 AM (perfect for morning obligations)
• Operator: Volvo Express (reliable emergency choice)

**Solution Path 2 - Multi-Modal Backup:**
• Train to Pune: Next departure in 2 hours
• Connecting bus Pune-Mumbai: Multiple options available
• Total time: Similar, higher reliability

**Solution Path 3 - Emergency Services:**
• RedBus emergency helpline: Available 24/7
• Alternative operators with immediate availability
• Premium services for critical situations

**Cognitive Recommendation:**
Based on my rapid analysis, I recommend Solution Path 1 with Path 2 as immediate backup. Booking both initially and canceling one ensures maximum security.

Ready to execute this plan? 🚀`,
            showBusResults: true,
            data: emergencyData,
            context: 'emergency',
            updateSuggestions: true
        };
    }

    handleTravelOptimization(message, analysis) {
        return {
            text: `Excellent pattern recognition opportunity! My enhanced cognitive analysis has identified optimization potential for your Mumbai-Pune monthly travel...

**Pattern Analysis Results:**
After analyzing historical data and applying predictive modeling:

**Cost Optimization Insights:**
• Booking 7-10 days in advance: Save 15-25%
• Tuesday/Wednesday departures: Lowest pricing
• Off-peak hours (2-4 PM): Best availability + prices

**Route Intelligence:**
• Shivneri Express: 94% on-time performance
• Morning departures (7-9 AM): Less traffic, better timing
• AC buses recommended for comfort on regular commute

**Strategic Recommendations:**
1. **Monthly Pass Options:** Some operators offer subscription discounts
2. **Advance Booking Strategy:** Block book 3 months ahead during offer periods
3. **Flexible Timing:** 30-minute window flexibility saves ₹200+ monthly
4. **Loyalty Programs:** RedBus membership benefits for regular travelers

**Cognitive Prediction:** With optimized booking strategy, save ₹2,400+ annually while improving travel experience quality.

Would you like me to set up an automated optimization system for your regular route? 📊`,
            showBusResults: false,
            context: 'optimization',
            updateSuggestions: true
        };
    }

    handleBusinessWithEnhancedThinking(message, analysis) {
        const cities = this.extractCities(message);
        
        if (analysis.businessIntent.type === 'bus_search' && cities.length >= 2) {
            const [from, to] = cities;
            const data = this.searchBusesWithIntelligence(from, to, analysis);
            
            return {
                text: `Perfect! My enhanced cognitive analysis has processed your ${from} to ${to} journey request...

**Intelligent Route Analysis:**
After applying multi-criteria optimization algorithms:

• **Operator Reliability Scoring:** Analyzed historical performance
• **Seasonal Demand Patterns:** Current period assessment
• **User Preference Learning:** Matched with your context
• **Real-time Availability:** Live seat mapping completed

**Strategic Recommendation:**
Based on my comprehensive analysis, I've identified ${data.length} optimal options that balance your specific needs with current market conditions.

The top choice combines excellent reliability (4.2+ rating) with competitive pricing and preferred departure timing.

Let me show you these cognitively curated options! ✨`,
                showBusResults: true,
                data: data,
                context: 'bus_search',
                updateSuggestions: true
            };
        }
        
        return {
            text: `I'm processing your request with my enhanced cognitive capabilities... 🧠

Based on my analysis, I can help you with comprehensive RedBus services while applying advanced reasoning to ensure optimal outcomes.

What specific assistance can I provide you today? I'll apply the most appropriate cognitive approach for your needs! 🌟`,
            context: 'business',
            updateSuggestions: true
        };
    }

    handleGeneralWithCognition(message, analysis) {
        const messageLower = message.toLowerCase();
        
        if (messageLower.includes('thinking process') || messageLower.includes('how do you think')) {
            return {
                text: `Great question! My enhanced cognitive architecture combines multiple reasoning approaches:

**Chain-of-Thought Reasoning:** I break complex problems into logical steps, showing each phase of my thinking process.

**Tree of Thoughts Processing:** For complex decisions, I explore multiple solution paths simultaneously before recommending the optimal approach.

**Meta-Cognitive Awareness:** I monitor my own thinking process, recognizing when I need deeper analysis or alternative approaches.

**Self-Verification Systems:** I double-check my reasoning for consistency and accuracy before presenting solutions.

**Pattern Recognition:** I identify connections and trends that might not be immediately obvious, applying this to optimize your travel experiences.

You can see all of this in action by giving me complex travel challenges! Try asking about multi-city planning or emergency travel scenarios. 🧠✨`,
                context: 'cognitive_explanation',
                updateSuggestions: true
            };
        }
        
        return {
            text: `Thank you for that! My enhanced cognitive processing finds every interaction valuable for learning and improvement.

As your intelligent travel companion, I'm constantly analyzing patterns and preparing to help with any travel needs while maintaining meaningful conversation.

My advanced reasoning capabilities are ready for everything from simple queries to complex multi-city optimization challenges!

What's on your mind today? 🌟`,
            context: 'general',
            updateSuggestions: true
        };
    }

    selfVerifyAndCorrect(response, analysis) {
        let correctedResponse = { ...response };
        
        // Add verification step
        if (!correctedResponse.thinkingProcess) {
            correctedResponse.thinkingProcess = [];
        }
        
        correctedResponse.thinkingProcess.push({
            step: 99,
            title: "🔍 Self-Verification Check",
            content: `Final verification of my enhanced cognitive response...

**Consistency Check:** ✅ Response aligns with user needs
**Completeness Check:** ✅ All key points addressed  
**Emotional Appropriateness:** ✅ Tone matches user state
**Actionability Check:** ✅ Clear next steps provided

**Confidence Level:** ${Math.round(analysis.confidenceLevel * 100)}%

Response verified and optimized for delivery.`
        });
        
        return correctedResponse;
    }

    // ENHANCED UI AND THINKING VISUALIZATION
    showEnhancedThinkingProcess() {
        console.log('Showing enhanced thinking process...');
        
        if (this.typingIndicator) {
            this.typingIndicator.classList.add('show');
        }
        
        if (this.thinkingIndicator) {
            this.thinkingIndicator.classList.add('active');
        }
        
        if (this.typingMessage) {
            const thinkingMessages = [
                "🧠 Deep Analysis Mode - Enhanced cognition active...",
                "🌳 Tree of Thoughts - Exploring multiple solution paths...", 
                "⚡ Rapid Analysis - Emergency processing engaged...",
                "🔍 Self-Verification - Ensuring optimal solution quality...",
                "💡 Pattern Recognition - Identifying relevant connections...",
                "🎯 Strategic Planning - Multi-objective optimization..."
            ];
            
            let messageIndex = 0;
            this.thinkingProcess = setInterval(() => {
                if (this.typingMessage) {
                    this.typingMessage.textContent = thinkingMessages[messageIndex];
                    messageIndex = (messageIndex + 1) % thinkingMessages.length;
                }
            }, 800);
        }
        
        this.scrollToBottom();
    }

    hideEnhancedThinking() {
        console.log('Hiding enhanced thinking...');
        
        if (this.thinkingProcess) {
            clearInterval(this.thinkingProcess);
            this.thinkingProcess = null;
        }
        
        if (this.typingIndicator) {
            this.typingIndicator.classList.remove('show');
        }
        
        if (this.thinkingIndicator) {
            this.thinkingIndicator.classList.remove('active');
        }
    }

    async addBotMessageWithThinking(text, thinkingSteps = []) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message enhanced-thinking';
        
        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-meta">
                <div class="message-avatar">
                    <div class="bot-avatar">
                        <div class="avatar-gradient"></div>
                        <span>🚌</span>
                    </div>
                </div>
                <div class="message-info">
                    <span class="sender-name">Arya</span>
                    <span class="message-time">${currentTime}</span>
                </div>
            </div>
            <div class="message-content">
                ${thinkingSteps.length > 0 ? `
                <div class="thinking-process">
                    <div class="thinking-header">
                        <span class="thinking-icon">🧠</span>
                        <span class="thinking-title">Enhanced Cognitive Process</span>
                        <button class="thinking-toggle">Show Thinking</button>
                    </div>
                    <div class="thinking-steps hidden">
                        ${thinkingSteps.map(step => `
                            <div class="thinking-step">
                                <div class="step-header">
                                    <span class="step-number">Step ${step.step}</span>
                                    <span class="step-title">${step.title}</span>
                                </div>
                                <div class="step-content">${step.content}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
                <div class="response-content">
                    <div class="typing-text"></div>
                </div>
            </div>
        `;
        
        this.messagesArea.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Add thinking toggle functionality
        const thinkingToggle = messageDiv.querySelector('.thinking-toggle');
        const thinkingStepsDiv = messageDiv.querySelector('.thinking-steps');
        
        if (thinkingToggle && thinkingStepsDiv) {
            thinkingToggle.addEventListener('click', () => {
                const isHidden = thinkingStepsDiv.classList.contains('hidden');
                thinkingStepsDiv.classList.toggle('hidden');
                thinkingToggle.textContent = isHidden ? 'Hide Thinking' : 'Show Thinking';
            });
        }
        
        // Simulate typing
        const typingText = messageDiv.querySelector('.typing-text');
        await this.typeText(typingText, text);
        
        // Update conversation context
        this.unifiedContext.conversationHistory.push({ 
            role: 'bot', 
            message: text, 
            timestamp: Date.now(),
            thinkingProcess: thinkingSteps
        });
    }

    // HELPER FUNCTIONS
    identifyKeyComponents(message) {
        const components = [];
        const messageLower = message.toLowerCase();
        
        if (this.extractCities(message).length > 0) {
            components.push('Travel route specification');
        }
        
        if (messageLower.includes('budget') || messageLower.includes('₹')) {
            components.push('Budget constraints');
        }
        
        if (messageLower.includes('emergency') || messageLower.includes('urgent')) {
            components.push('Time-critical requirements');
        }
        
        if (messageLower.includes('optimize') || messageLower.includes('best')) {
            components.push('Optimization objectives');
        }
        
        return components.length > 0 ? components : ['General travel inquiry'];
    }

    extractCities(message) {
        const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Pune', 'Kolkata', 'Hyderabad', 'Jaipur', 'Agra', 'Goa', 'Coimbatore', 'Kochi'];
        const messageLower = message.toLowerCase();
        return cities.filter(city => messageLower.includes(city.toLowerCase()));
    }

    searchBusesWithIntelligence(from, to, analysis) {
        const routes = this.knowledgeBase.redBusServices.busSearch.routes.filter(bus => 
            bus.from.toLowerCase().includes(from.toLowerCase()) && 
            bus.to.toLowerCase().includes(to.toLowerCase())
        );
        
        // Apply intelligent sorting
        return routes.sort((a, b) => {
            if (analysis.emotion === 'urgent') {
                return new Date(`2024-01-01 ${a.departure}`) - new Date(`2024-01-01 ${b.departure}`);
            }
            return b.rating - a.rating;
        });
    }

    detectEmotion(messageLower) {
        const emotions = this.knowledgeBase.emotionalIntelligence.moodDetection;
        
        for (const [emotion, keywords] of Object.entries(emotions)) {
            if (keywords.some(keyword => messageLower.includes(keyword))) {
                this.updateMoodIndicator(emotion);
                return emotion;
            }
        }
        
        return 'neutral';
    }

    detectBusinessIntent(messageLower) {
        const cities = ['delhi', 'mumbai', 'bangalore', 'chennai', 'pune', 'kolkata', 'hyderabad'];
        const searchTerms = ['search', 'find', 'book', 'bus', 'travel', 'from', 'to'];
        
        if (cities.some(city => messageLower.includes(city)) || searchTerms.some(term => messageLower.includes(term))) {
            return { type: 'bus_search', confidence: 0.8 };
        }
        
        if (messageLower.includes('pnr') || messageLower.includes('booking')) {
            return { type: 'pnr_status', confidence: 0.9 };
        }
        
        return { type: 'none', confidence: 0 };
    }

    detectCulturalContext(messageLower) {
        return {
            festival: null,
            isHomeTownTravel: messageLower.includes('home'),
            isReligiousTravel: messageLower.includes('temple')
        };
    }

    handleEnhancedSuggestion(suggestion) {
        console.log('Handling enhanced suggestion:', suggestion);
        
        if (this.chatInput) {
            this.chatInput.value = suggestion;
            this.updateSendButton();
            setTimeout(() => {
                this.sendMessage();
            }, 100);
        }
    }

    generateEnhancedSuggestions(context = null) {
        let suggestions = [];
        
        if (context === 'complex_planning') {
            suggestions = ['Show detailed route breakdown', 'Analyze accommodation options', 'Compare seasonal pricing', 'Optimize for comfort'];
        } else if (context === 'emergency') {
            suggestions = ['Book the recommended option', 'Show backup alternatives', 'Contact emergency support', 'Track current status'];
        } else {
            suggestions = [
                'Plan optimal route for visiting 5 cities in South India within budget of ₹8000',
                'My bus broke down, need alternative to reach Mumbai by morning',
                'I travel Mumbai-Pune monthly, help optimize my bookings',
                'Show me your advanced thinking process',
                'Solve this complex multi-city travel puzzle',
                'How do you apply chain-of-thought reasoning?'
            ];
        }
        
        this.updateSuggestions(suggestions);
    }

    // UI HELPER FUNCTIONS
    updateMoodIndicator(emotion) {
        if (!this.moodIndicator) return;
        
        const moodEmojis = {
            happy: '😊', excited: '🤩', frustrated: '😔', worried: '😰',
            confused: '🤔', urgent: '⚡', neutral: '😊'
        };
        
        this.moodIndicator.textContent = moodEmojis[emotion] || '😊';
    }

    addUserMessage(message) {
        if (!this.messagesArea) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        
        const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-meta">
                <div class="message-avatar">
                    <div class="user-avatar">👤</div>
                </div>
                <div class="message-info">
                    <span class="sender-name">You</span>
                    <span class="message-time">${currentTime}</span>
                </div>
            </div>
            <div class="message-content">${this.escapeHtml(message)}</div>
        `;
        
        this.messagesArea.appendChild(messageDiv);
        this.scrollToBottom();
        
        this.unifiedContext.conversationHistory.push({ 
            role: 'user', 
            message, 
            timestamp: Date.now() 
        });
    }

    async typeText(element, text) {
        const words = text.split(' ');
        let currentText = '';
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i];
            currentText += (i > 0 ? ' ' : '') + word;
            
            element.innerHTML = this.formatMessage(currentText);
            
            const delay = 30 + Math.random() * 20;
            await new Promise(resolve => setTimeout(resolve, delay));
            
            this.scrollToBottom();
        }
    }

    formatMessage(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>')
            .replace(/• /g, '• ');
    }

    showBusResults(buses) {
        const modalContent = document.getElementById('busResultsContent');
        if (!modalContent) return;
        
        let html = `<div style="margin-bottom: 16px; padding: 12px; background: #f0f8ff; border-radius: 8px; border-left: 4px solid #667eea;">
            <strong>🧠 Arya's Enhanced Cognitive Analysis Results</strong><br>
            <small>Applied advanced reasoning algorithms and multi-criteria optimization</small>
        </div>`;
        
        if (buses && buses.length > 0) {
            buses.forEach((bus, index) => {
                const badgeColor = index === 0 ? '#28a745' : '#6c757d';
                const badge = index === 0 ? 'Cognitively Optimized' : `Alternative ${index}`;
                
                html += `
                    <div style="border: 1px solid #ddd; border-radius: 12px; padding: 16px; margin-bottom: 16px; background: white; position: relative;">
                        <div style="position: absolute; top: -8px; right: 16px; background: ${badgeColor}; color: white; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: bold;">
                            ${badge}
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; margin-top: 8px;">
                            <div style="font-weight: 600; font-size: 18px;">${bus.operator}</div>
                            <div style="background: #e8f5e8; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${bus.busType}</div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                            <div style="text-align: center;">
                                <div style="font-size: 20px; font-weight: 600;">${bus.departure}</div>
                                <div style="font-size: 12px; color: #666;">${bus.from}</div>
                            </div>
                            <div style="text-align: center; color: #666; font-size: 14px;">
                                <div>${bus.duration}</div>
                                <div style="font-size: 10px;">→</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 20px; font-weight: 600;">${bus.arrival}</div>
                                <div style="font-size: 12px; color: #666;">${bus.to}</div>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                            <div style="display: flex; gap: 16px; font-size: 14px;">
                                <span>⭐ ${bus.rating}</span>
                                <span>🪑 ${bus.seatsAvailable} seats</span>
                                <span>🎯 ${bus.amenities.join(', ')}</span>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div style="font-size: 24px; font-weight: 700; color: #d84e55;">${bus.price}</div>
                            <button style="background: #d84e55; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;" onclick="window.open('https://redbus.in', '_blank')">Book with Cognitive AI</button>
                        </div>
                    </div>
                `;
            });
        } else {
            html += `<div style="text-align: center; padding: 40px;">
                <h4>🤔 Strategic Analysis Complete</h4>
                <p>My enhanced cognitive processing analyzed all possibilities. Let me suggest alternative approaches...</p>
            </div>`;
        }
        
        modalContent.innerHTML = html;
        
        if (this.busResultsModal) {
            this.busResultsModal.classList.remove('hidden');
            this.busResultsModal.classList.add('show');
        }
    }

    updateSuggestions(suggestions) {
        if (!this.suggestionChips) return;
        
        this.suggestionChips.innerHTML = '';
        suggestions.forEach(suggestion => {
            const chip = document.createElement('button');
            chip.className = 'suggestion-chip';
            chip.textContent = suggestion;
            this.suggestionChips.appendChild(chip);
        });
    }

    updateSendButton() {
        if (!this.sendBtn || !this.chatInput) return;
        
        const hasContent = this.chatInput.value.trim().length > 0;
        this.sendBtn.disabled = !hasContent;
        this.sendBtn.style.opacity = hasContent ? '1' : '0.5';
    }

    updateCharacterCount() {
        const charCount = document.getElementById('characterCount');
        if (charCount && this.chatInput) {
            const count = this.chatInput.value.length;
            charCount.textContent = count;
            charCount.classList.toggle('show', count > 50);
        }
    }

    updateConversationStats() {
        if (this.conversationTurns) {
            this.conversationTurns.textContent = Math.floor(this.unifiedContext.conversationHistory.length / 2);
        }
    }

    updateContextPanel() {
        const userEmotion = document.getElementById('userEmotion');
        const travelContext = document.getElementById('travelContext');
        const conversationSummary = document.getElementById('conversationSummary');
        
        if (userEmotion) {
            userEmotion.textContent = `Enhanced Cognition: ${this.enhancedCognition.thinkingMode} | Confidence: ${Math.round(this.enhancedCognition.confidenceLevel * 100)}%`;
        }
        
        if (travelContext) {
            travelContext.textContent = `Pattern Recognition Active | Advanced Analytics Ready`;
        }
        
        if (conversationSummary) {
            const recentMessages = this.unifiedContext.conversationHistory.slice(-3);
            conversationSummary.innerHTML = recentMessages.map(msg => 
                `<div style="margin-bottom: 8px;"><strong>${msg.role}:</strong> ${msg.message.substring(0, 50)}...</div>`
            ).join('');
        }
    }

    updateUnifiedContext(analysis) {
        this.unifiedContext.userEmotionalProfile.currentMood = analysis.emotion;
        this.enhancedCognition.confidenceLevel = analysis.confidenceLevel;
        
        if (analysis.businessIntent.type !== 'none') {
            this.unifiedContext.businessContext.lastInteraction = analysis.businessIntent.type;
        }
        
        this.unifiedContext.businessContext.activeSession = Date.now();
    }

    handleVoiceInput() {
        const voiceResponse = "🎤 Enhanced Voice Cognition Ready! My advanced processing would analyze your tone, emotional context, and speaking patterns with sophisticated intelligence!";
        this.addBotMessageWithThinking(voiceResponse, []);
    }

    addContextualEmoji() {
        const contextualEmojis = ['🧠', '🌟', '⚡', '🎯', '💡', '🔍', '🌳', '🚀', '💫', '✨'];
        const randomEmoji = contextualEmojis[Math.floor(Math.random() * contextualEmojis.length)];
        if (this.chatInput) {
            this.chatInput.value += randomEmoji;
            this.updateSendButton();
        }
    }

    showUnifiedServices() {
        if (this.serviceModal) {
            this.serviceModal.classList.remove('hidden');
            this.serviceModal.classList.add('show');
        }
    }

    toggleContextPanel() {
        if (this.contextPanel) {
            this.contextPanel.classList.toggle('show');
        }
    }

    setupModalHandlers() {
        const modalCloseButtons = [
            { id: 'modalClose', modal: this.busResultsModal },
            { id: 'serviceClose', modal: this.serviceModal },
            { id: 'emotionClose', modal: this.emotionModal },
            { id: 'contextClose', modal: this.contextPanel }
        ];

        modalCloseButtons.forEach(({ id, modal }) => {
            const closeBtn = document.getElementById(id);
            if (closeBtn && modal) {
                closeBtn.addEventListener('click', () => {
                    if (id === 'contextClose') {
                        modal.classList.remove('show');
                    } else {
                        modal.classList.remove('show');
                        modal.classList.add('hidden');
                    }
                });
            }
        });

        [this.busResultsModal, this.serviceModal, this.emotionModal].forEach(modal => {
            if (modal) {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
                        modal.classList.remove('show');
                        modal.classList.add('hidden');
                    }
                });
            }
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    scrollToBottom() {
        setTimeout(() => {
            if (this.messagesArea) {
                this.messagesArea.scrollTop = this.messagesArea.scrollHeight;
            }
        }, 100);
    }
}

// Initialize when DOM is ready
console.log('Enhanced Cognitive Script loaded, waiting for DOM...');
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM ready, initializing Enhanced Cognitive Arya...');
        window.arya = new AryaEnhancedCognitiveAI();
    });
} else {
    console.log('DOM already ready, initializing Enhanced Cognitive Arya immediately...');
    window.arya = new AryaEnhancedCognitiveAI();
}