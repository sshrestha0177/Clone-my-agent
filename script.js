// script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const toneOptions = document.querySelectorAll('.tone-option');
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.getElementById('file-input');
    const uploadedFilesContainer = document.getElementById('uploaded-files');
    const analyzeBtn = document.getElementById('analyze-btn');
    const analysisResult = document.getElementById('analysis-result');
    const generateBtn = document.getElementById('generate-btn');
    const regenerateBtn = document.getElementById('regenerate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');
    const outputContent = document.querySelector('.output-content');
    const uploadSection = document.querySelector('.upload-section');
    
    // State variables
    let selectedTone = 'friendly';
    let uploadedFiles = [];
    let userToneProfile = null;
    
    // Set up tone selection
    toneOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            toneOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            option.classList.add('selected');
            
            // Update selected tone
            selectedTone = option.getAttribute('data-tone');
            
            // Show/hide upload area based on selection
            if (selectedTone === 'match') {
                uploadSection.style.display = 'block';
                analyzeBtn.style.display = 'block';
            } else {
                uploadSection.style.display = 'none';
                analyzeBtn.style.display = 'none';
                analysisResult.classList.add('d-none');
            }
        });
    });
    
    // Set first tone as default selected
    if (toneOptions.length > 0) {
        toneOptions[0].classList.add('selected');
    }
    
    // File upload handling
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', handleFileUpload);
    
    // Drag and drop functionality
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.backgroundColor = 'rgba(124, 58, 237, 0.05)';
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'var(--border)';
        uploadArea.style.backgroundColor = 'transparent';
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border)';
        uploadArea.style.backgroundColor = 'transparent';
        
        if (e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            handleFileUpload({ target: fileInput });
        }
    });
    
    // Analyze writing style
    analyzeBtn.addEventListener('click', analyzeWritingStyle);
    
    // Generate email
    generateBtn.addEventListener('click', generateEmail);
    
    // Regenerate email
    regenerateBtn.addEventListener('click', generateEmail);
    
    // Copy email text
    copyBtn.addEventListener('click', () => {
        const text = outputContent.textContent;
        navigator.clipboard.writeText(text)
            .then(() => {
                // Show feedback
                const originalHtml = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check me-2"></i> Copied!';
                setTimeout(() => {
                    copyBtn.innerHTML = originalHtml;
                }, 2000);
            })
            .catch(err => {
                console.error('Could not copy text: ', err);
            });
    });
    
    // Download email
    downloadBtn.addEventListener('click', () => {
        const text = outputContent.textContent;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'email-draft.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
    
    // File upload handler
    function handleFileUpload(event) {
        const files = event.target.files;
        if (!files || files.length === 0) return;
        
        // Clear previous files if needed
        if (uploadedFiles.length + files.length > 3) {
            alert('You can only upload up to 3 files');
            return;
        }
        
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            
            // Only accept text files
            if (file.type !== 'text/plain') {
                alert('Please upload only text files (.txt)');
                continue;
            }
            
            // Add to uploaded files list
            uploadedFiles.push(file);
            
            // Create UI element for the uploaded file
            const fileElement = document.createElement('div');
            fileElement.className = 'uploaded-file';
            fileElement.innerHTML = `
                <i class="fas fa-file-alt"></i>
                <span>${file.name}</span>
                <i class="fas fa-times remove" data-index="${uploadedFiles.length - 1}"></i>
            `;
            
            uploadedFilesContainer.appendChild(fileElement);
        }
        
        // Add event listeners to remove buttons
        document.querySelectorAll('.remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                uploadedFiles.splice(index, 1);
                updateUploadedFilesUI();
            });
        });
        
        // Reset file input
        fileInput.value = '';
    }
    
    // Update uploaded files UI
    function updateUploadedFilesUI() {
        uploadedFilesContainer.innerHTML = '';
        
        uploadedFiles.forEach((file, index) => {
            const fileElement = document.createElement('div');
            fileElement.className = 'uploaded-file';
            fileElement.innerHTML = `
                <i class="fas fa-file-alt"></i>
                <span>${file.name}</span>
                <i class="fas fa-times remove" data-index="${index}"></i>
            `;
            
            uploadedFilesContainer.appendChild(fileElement);
        });
        
        // Add event listeners to remove buttons
        document.querySelectorAll('.remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                uploadedFiles.splice(index, 1);
                updateUploadedFilesUI();
            });
        });
    }
    
    // Analyze writing style from uploaded files
    function analyzeWritingStyle() {
        if (uploadedFiles.length === 0) {
            alert('Please upload at least one email file to analyze your writing style');
            return;
        }
        
        const originalHtml = analyzeBtn.innerHTML;
        analyzeBtn.innerHTML = '<div class="loading me-2"></div> Analyzing...';
        analyzeBtn.disabled = true;
        
        // Simulate analysis process
        setTimeout(() => {
            // In a real application, this would analyze the text content of the files
            // and extract writing style characteristics
            
            userToneProfile = {
                tone: 'friendly',
                formality: 'medium',
                sentenceLength: 'medium',
                emotionalTone: 'positive'
            };
            
            // Show analysis results
            analysisResult.classList.remove('d-none');
            
            analyzeBtn.innerHTML = originalHtml;
            analyzeBtn.disabled = false;
            
            alert('Your writing style has been analyzed successfully! We\'ve identified your unique tone characteristics.');
        }, 2000);
    }
    
    // Email generation function
    function generateEmail() {
        const businessType = document.getElementById('business-type').value;
        const emailContext = document.getElementById('email-context').value;
        const keyPoints = document.getElementById('key-points').value;
        
        // Validate inputs
        if (!businessType || !emailContext) {
            outputContent.innerHTML = '<p class="text-center text-danger m-4">Please select both business type and email context</p>';
            return;
        }
        
        // If using tone matching, validate files
        if (selectedTone === 'match' && uploadedFiles.length === 0) {
            outputContent.innerHTML = '<p class="text-center text-danger m-4">Please upload at least one email file to match your tone</p>';
            return;
        }
        
        // Show loading state
        outputContent.innerHTML = '<p class="text-center m-4"><span class="loading me-2"></span>Generating your email...</p>';
        generateBtn.disabled = true;
        
        // In a real implementation, this would call the OpenAI API
        // For now, we'll simulate the API call with a timeout
        setTimeout(() => {
            // Generate email based on inputs
            const email = generateEmailContent(businessType, emailContext, selectedTone, keyPoints);
            
            // Display the email
            outputContent.innerHTML = email;
            
            // Re-enable button
            generateBtn.disabled = false;
        }, 1500);
    }
    
    // Function to generate email content (simulated AI response)
    function generateEmailContent(businessType, context, tone, points) {
        // These would be replaced with actual API calls to OpenAI in production
        const businessTypes = {
            freelancer: "Freelancer",
            ecommerce: "E-commerce Store",
            service: "Service Business",
            creator: "Content Creator",
            other: "Business"
        };
        
        const contexts = {
            response: "Response to a customer inquiry",
            followup: "Follow-up email",
            promotion: "Promotional offer",
            notification: "Important update",
            thankyou: "Thank you message"
        };
        
        const tones = {
            friendly: "friendly and approachable",
            professional: "professional and polished",
            casual: "casual and relaxed",
            match: "matched to your unique writing style"
        };
        
        // Sample email templates based on tone
        const emailTemplates = {
            friendly: `Hi there,

I hope this email finds you well! I'm reaching out regarding ${contexts[context].toLowerCase()}.

${points ? `To address your points: ${points}` : ''}

Please don't hesitate to reach out if you have any questions or need further assistance.

Warm regards,
Your ${businessTypes[businessType]} Team`,
            
            professional: `Dear Recipient,

I am writing to you today regarding ${contexts[context].toLowerCase()}.

${points ? `Key points to note: ${points}` : ''}

Should you require any additional information, please do not hesitate to contact us.

Sincerely,
${businessTypes[businessType]} Team`,
            
            casual: `Hey!

Quick note about ${contexts[context].toLowerCase()}.

${points ? `Just to highlight: ${points}` : ''}

Let me know if you have any questions!

Cheers,
${businessTypes[businessType]}`,
            
            match: `Hi there,

Hope you're having a great week! I'm touching base about ${contexts[context].toLowerCase()}.

${points ? `Wanted to make sure we cover: ${points}` : ''}

Feel free to ping me if anything comes up or if you have questions.

All the best,
${businessTypes[businessType]}`
        };
        
        return `<div class="email-template">
            <p>${emailTemplates[tone]}</p>
            <div class="email-meta">
                <p><strong>Tone:</strong> ${tones[tone]}</p>
                <p><strong>Context:</strong> ${contexts[context]}</p>
                ${tone === 'match' ? '<p><strong>Style:</strong> Matched to your writing style</p>' : ''}
            </div>
        </div>`;
    }

    // API Integration Functions (for when you connect to OpenAI)
    async function callOpenAIAPI(prompt) {
        // This is where you would integrate with the OpenAI API
        // You'll need to add your API key and set up the request
        
        /* Example code for calling OpenAI API:
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer YOUR_OPENAI_API_KEY`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful assistant that generates emails based on user instructions.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });
        
        if (!response.ok) {
            throw new Error('API request failed');
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
        */
        
        // For now, we'll return a simulated response
        return "This is where the AI-generated email would appear. In a real implementation, this would come from the OpenAI API.";
    }
    
    async function analyzeToneWithAPI(text) {
        // This is where you would integrate with the OpenAI API for tone analysis
        
        /* Example code for tone analysis:
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer YOUR_OPENAI_API_KEY`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful assistant that analyzes writing style and tone. Return a JSON object with tone characteristics.'
                    },
                    {
                        role: 'user',
                        content: `Analyze the tone of this text: ${text}`
                    }
                ],
                temperature: 0.3,
                max_tokens: 500
            })
        });
        
        if (!response.ok) {
            throw new Error('API request failed');
        }
        
        const data = await response.json();
        return JSON.parse(data.choices[0].message.content);
        */
        
        // For now, we'll return a simulated analysis
        return {
            tone: "friendly",
            formality: "medium",
            sentenceLength: "medium",
            emotionalTone: "positive"
        };
    }
});