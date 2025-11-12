// NABA Proddig 2025 - Application Logic
// Author: André Conti Silva
// Version: 1.0

// Global State
let currentSection = 0;
let formData = {};
const totalSections = 8;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    setupAutoSave();
    console.log('NABA Proddig 2025 System Initialized');
});

// Start Application
function startApplication() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('progressContainer').style.display = 'block';
    currentSection = 1;
    renderSection(1);
    updateProgress();
}

// Load Saved Data
function loadSavedData() {
    const saved = localStorage.getItem('nabaProddig2025');
    if (saved) {
        formData = JSON.parse(saved);
        showAlert('Dati caricati con successo!', 'success');
        startApplication();
        populateFormFields();
    } else {
        showAlert('Nessuna bozza salvata trovata.', 'warning');
    }
}

// Save to LocalStorage
function saveToLocalStorage() {
    localStorage.setItem('nabaProddig2025', JSON.stringify(formData));
    console.log('Data saved to localStorage');
}

// Auto-save setup
function setupAutoSave() {
    setInterval(() => {
        if (currentSection > 0) {
            collectFormData();
            saveToLocalStorage();
        }
    }, 30000); // Auto-save every 30 seconds
}

// Load from LocalStorage
function loadFromLocalStorage() {
    const saved = localStorage.getItem('nabaProddig2025');
    if (saved) {
        formData = JSON.parse(saved);
    } else {
        // Initialize with project code
        formData.projectCode = generateProjectCode();
        formData.registrationDate = new Date().toISOString().split('T')[0];
    }
}

// Generate Project Code
function generateProjectCode() {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `NABAPROD-${year}-${random}`;
}

// Render Section
function renderSection(sectionNumber) {
    const container = document.getElementById('formContainer');
    
    switch(sectionNumber) {
        case 1:
            container.innerHTML = renderSection1();
            break;
        case 2:
            container.innerHTML = renderSection2();
            break;
        case 3:
            container.innerHTML = renderSection3();
            break;
        case 4:
            container.innerHTML = renderSection4();
            break;
        case 5:
            container.innerHTML = renderSection5();
            break;
        case 6:
            container.innerHTML = renderSection6();
            break;
        case 7:
            container.innerHTML = renderSection7();
            break;
        case 8:
            container.innerHTML = renderSection8();
            break;
    }
    
    populateFormFields();
    setupCharCounters();
    setupConditionalFields();
}

// Section 1: Initial Registration
function renderSection1() {
    return `
        <div class="form-section active">
            <h2>📝 Sezione 1: Modulo di Registrazione Iniziale</h2>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Codice Progetto</label>
                    <input type="text" id="projectCode" value="${formData.projectCode || ''}" readonly>
                </div>
                <div class="form-group">
                    <label>Data Registrazione</label>
                    <input type="date" id="registrationDate" value="${formData.registrationDate || ''}" readonly>
                </div>
            </div>

            <div class="form-group">
                <label class="required">Categoria di Progetto</label>
                <div class="radio-group">
                    <div class="radio-option">
                        <input type="radio" name="projectCategory" id="cat1" value="cortometraggio" 
                            ${formData.projectCategory === 'cortometraggio' ? 'checked' : ''}>
                        <div class="option-content">
                            <div class="option-title">Cortometraggio</div>
                            <div class="option-description">Opere narrative 5-20 minuti (Budget: 20.000 - 80.000 Dinheiros)</div>
                        </div>
                    </div>
                    <div class="radio-option">
                        <input type="radio" name="projectCategory" id="cat2" value="videogiochi"
                            ${formData.projectCategory === 'videogiochi' ? 'checked' : ''}>
                        <div class="option-content">
                            <div class="option-title">Videogiochi e Contenuti Interattivi</div>
                            <div class="option-description">Esperienze narrative interattive (Budget: 80.000 - 250.000 Dinheiros)</div>
                        </div>
                    </div>
                    <div class="radio-option">
                        <input type="radio" name="projectCategory" id="cat3" value="serie"
                            ${formData.projectCategory === 'serie' ? 'checked' : ''}>
                        <div class="option-content">
                            <div class="option-title">Serie Animata/Live-Action</div>
                            <div class="option-description">Episodi pilota o primi episodi (Budget: 100.000 - 300.000 Dinheiros)</div>
                        </div>
                    </div>
                </div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Informazioni Base del Progetto</h3>
            
            <div class="form-group">
                <label class="required">Titolo Progetto</label>
                <input type="text" id="projectTitle" value="${formData.projectTitle || ''}" required>
            </div>

            <div class="form-group">
                <label>Sottotitolo/Tagline</label>
                <input type="text" id="projectSubtitle" value="${formData.projectSubtitle || ''}">
            </div>

            <div class="form-group">
                <label class="required">Sinossi Breve (max 500 caratteri)</label>
                <textarea id="briefSynopsis" maxlength="500" data-maxchars="500">${formData.briefSynopsis || ''}</textarea>
                <div class="char-counter" id="briefSynopsis-counter">0 / 500</div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Informazioni sull'Impresa</h3>

            <div class="form-group">
                <label class="required">Ragione Sociale</label>
                <input type="text" id="companyName" value="${formData.companyName || ''}" required>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Partita IVA</label>
                    <input type="text" id="companyVAT" value="${formData.companyVAT || ''}" 
                           pattern="[0-9]{11}" placeholder="12345678901" required>
                </div>
                <div class="form-group">
                    <label class="required">Data Apertura Impresa</label>
                    <input type="date" id="companyOpenDate" value="${formData.companyOpenDate || ''}" required>
                    <small style="color: var(--text-secondary);">Deve essere inferiore a 12 mesi dalla scadenza del bando</small>
                </div>
            </div>

            <div class="form-group">
                <label class="required">Sede Legale</label>
                <input type="text" id="companyAddress" value="${formData.companyAddress || ''}" required>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Coordinatore del Progetto</h3>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Nome e Cognome</label>
                    <input type="text" id="coordinatorName" value="${formData.coordinatorName || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Ruolo nell'Impresa</label>
                    <input type="text" id="coordinatorRole" value="${formData.coordinatorRole || ''}" required>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Email</label>
                    <input type="email" id="coordinatorEmail" value="${formData.coordinatorEmail || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Telefono</label>
                    <input type="tel" id="coordinatorPhone" value="${formData.coordinatorPhone || ''}" required>
                </div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Budget Richiesto</h3>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Importo Totale Progetto (Dinheiros)</label>
                    <input type="number" id="totalBudget" value="${formData.totalBudget || ''}" 
                           min="20000" step="1000" onchange="calculateFinancing()" required>
                </div>
                <div class="form-group">
                    <label>Finanziamento Richiesto (60%)</label>
                    <input type="number" id="requestedFinancing" value="${formData.requestedFinancing || ''}" readonly>
                </div>
            </div>

            ${renderNavigation(1)}
        </div>
    `;
}

// Section 2: Administrative Information
function renderSection2() {
    return `
        <div class="form-section active">
            <h2>📋 Sezione 2: Modulo A - Informazioni Amministrative</h2>
            
            <h3 style="color: var(--secondary-color);">Dati del Coordinatore</h3>
            
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Nome</label>
                    <input type="text" id="coord2Name" value="${formData.coord2Name || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Cognome</label>
                    <input type="text" id="coord2Surname" value="${formData.coord2Surname || ''}" required>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Data di Nascita</label>
                    <input type="date" id="coord2BirthDate" value="${formData.coord2BirthDate || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Luogo di Nascita</label>
                    <input type="text" id="coord2BirthPlace" value="${formData.coord2BirthPlace || ''}" required>
                </div>
            </div>

            <div class="form-group">
                <label class="required">Codice Fiscale</label>
                <input type="text" id="coord2FiscalCode" value="${formData.coord2FiscalCode || ''}" 
                       pattern="[A-Z]{6}[0-9]{2}[A-Z][0-9]{2}[A-Z][0-9]{3}[A-Z]" 
                       placeholder="RSSMRA80A01H501U" required>
            </div>

            <div class="form-group">
                <label class="required">Indirizzo Residenza</label>
                <input type="text" id="coord2Address" value="${formData.coord2Address || ''}" required>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Email Professionale</label>
                    <input type="email" id="coord2ProfEmail" value="${formData.coord2ProfEmail || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Telefono/Cellulare</label>
                    <input type="tel" id="coord2ProfPhone" value="${formData.coord2ProfPhone || ''}" required>
                </div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Dati dell'Impresa</h3>

            <div class="form-group">
                <label class="required">Ragione Sociale Completa</label>
                <input type="text" id="company2FullName" value="${formData.company2FullName || ''}" required>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Forma Giuridica</label>
                    <select id="company2LegalForm" required>
                        <option value="">Seleziona...</option>
                        <option value="srl" ${formData.company2LegalForm === 'srl' ? 'selected' : ''}>S.r.l.</option>
                        <option value="spa" ${formData.company2LegalForm === 'spa' ? 'selected' : ''}>S.p.A.</option>
                        <option value="snc" ${formData.company2LegalForm === 'snc' ? 'selected' : ''}>S.n.c.</option>
                        <option value="sas" ${formData.company2LegalForm === 'sas' ? 'selected' : ''}>S.a.s.</option>
                        <option value="ditta" ${formData.company2LegalForm === 'ditta' ? 'selected' : ''}>Ditta Individuale</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="required">Partita IVA</label>
                    <input type="text" id="company2VAT" value="${formData.company2VAT || ''}" 
                           pattern="[0-9]{11}" required>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Codice REA</label>
                    <input type="text" id="company2REA" value="${formData.company2REA || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Data Costituzione</label>
                    <input type="date" id="company2FoundDate" value="${formData.company2FoundDate || ''}" required>
                </div>
            </div>

            <div class="form-group">
                <label class="required">Sede Legale Completa</label>
                <input type="text" id="company2LegalAddress" value="${formData.company2LegalAddress || ''}" required>
            </div>

            <div class="form-group">
                <label>Sede Operativa</label>
                <input type="text" id="company2OperAddress" value="${formData.company2OperAddress || ''}">
            </div>

            <div class="form-group">
                <label class="required">Capitale Sociale (Euro)</label>
                <input type="number" id="company2Capital" value="${formData.company2Capital || ''}" 
                       min="1" step="0.01" required>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Composizione Societaria</h3>
            
            <div id="partnersTable"></div>
            <button type="button" class="btn btn-small" onclick="addPartner()">➕ Aggiungi Socio</button>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Budget Riassuntivo del Progetto</h3>
            
            <div id="budgetSummaryTable"></div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Dichiarazione di Eleggibilità</h3>
            
            <div class="checkbox-group">
                <div class="checkbox-option">
                    <input type="checkbox" id="declare1" ${formData.declare1 ? 'checked' : ''}>
                    <label for="declare1">Dichiaro che l'impresa è stata costituita da meno di 12 mesi</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="declare2" ${formData.declare2 ? 'checked' : ''}>
                    <label for="declare2">Dichiaro che tutti i soci non hanno esperienza professionale comprovata nel settore</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="declare3" ${formData.declare3 ? 'checked' : ''}>
                    <label for="declare3">Dichiaro di possedere tutti i diritti necessari per il progetto</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="declare4" ${formData.declare4 ? 'checked' : ''}>
                    <label for="declare4">Dichiaro la veridicità di tutte le informazioni fornite</label>
                </div>
            </div>

            ${renderNavigation(2)}
        </div>
    `;
}

// Section 3: Technical Description
function renderSection3() {
    return `
        <div class="form-section active">
            <h2>🎨 Sezione 3: Modulo B - Descrizione Tecnica del Progetto</h2>
            
            <h3 style="color: var(--secondary-color);">Informazioni Base</h3>
            
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Titolo Definitivo</label>
                    <input type="text" id="finalTitle" value="${formData.finalTitle || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Genere</label>
                    <input type="text" id="genre" value="${formData.genre || ''}" required>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Durata Prevista</label>
                    <input type="text" id="duration" value="${formData.duration || ''}" 
                           placeholder="es: 15 minuti, 5 episodi da 20 min" required>
                </div>
                <div class="form-group">
                    <label class="required">Formato</label>
                    <input type="text" id="format" value="${formData.format || ''}" 
                           placeholder="es: 16:9, 4K, VR" required>
                </div>
            </div>

            <div class="form-group">
                <label class="required">Sinossi Completa (max 2000 caratteri)</label>
                <textarea id="fullSynopsis" maxlength="2000" data-maxchars="2000" rows="6">${formData.fullSynopsis || ''}</textarea>
                <div class="char-counter" id="fullSynopsis-counter">0 / 2000</div>
            </div>

            <div class="form-group">
                <label class="required">Descrizione Dettagliata del Concetto (max 5000 caratteri)</label>
                <textarea id="detailedConcept" maxlength="5000" data-maxchars="5000" rows="10">${formData.detailedConcept || ''}</textarea>
                <div class="char-counter" id="detailedConcept-counter">0 / 5000</div>
                <small style="color: var(--text-secondary);">Includere approccio narrativo, stile visivo, target audience, elementi innovativi</small>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Obiettivi Artistici e Narrativi</h3>

            <div class="form-group">
                <label class="required">Tema Centrale e Messaggio (max 1500 caratteri)</label>
                <textarea id="centralTheme" maxlength="1500" data-maxchars="1500" rows="5">${formData.centralTheme || ''}</textarea>
                <div class="char-counter" id="centralTheme-counter">0 / 1500</div>
            </div>

            <div class="form-group">
                <label class="required">Approccio Narrativo e Struttura (max 2000 caratteri)</label>
                <textarea id="narrativeApproach" maxlength="2000" data-maxchars="2000" rows="6">${formData.narrativeApproach || ''}</textarea>
                <div class="char-counter" id="narrativeApproach-counter">0 / 2000</div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Target Audience</h3>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Età Target</label>
                    <input type="text" id="targetAge" value="${formData.targetAge || ''}" 
                           placeholder="es: 18-35 anni" required>
                </div>
                <div class="form-group">
                    <label class="required">Demografia</label>
                    <input type="text" id="targetDemo" value="${formData.targetDemo || ''}" 
                           placeholder="es: giovani urbani, gamers" required>
                </div>
            </div>

            <div class="form-group">
                <label class="required">Profilo del Pubblico Target (max 1000 caratteri)</label>
                <textarea id="audienceProfile" maxlength="1000" data-maxchars="1000" rows="4">${formData.audienceProfile || ''}</textarea>
                <div class="char-counter" id="audienceProfile-counter">0 / 1000</div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Innovazione e Originalità</h3>

            <div class="form-group">
                <label class="required">Elementi Innovativi del Progetto (max 2000 caratteri)</label>
                <textarea id="innovativeElements" maxlength="2000" data-maxchars="2000" rows="6">${formData.innovativeElements || ''}</textarea>
                <div class="char-counter" id="innovativeElements-counter">0 / 2000</div>
                <small style="color: var(--text-secondary);">Descrivere aspetti tecnici, narrativi o stilistici che rendono il progetto unico</small>
            </div>

            <div class="form-group">
                <label class="required">Tecnologie e Strumenti Innovativi (max 1500 caratteri)</label>
                <textarea id="innovativeTech" maxlength="1500" data-maxchars="1500" rows="5">${formData.innovativeTech || ''}</textarea>
                <div class="char-counter" id="innovativeTech-counter">0 / 1500</div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Approccio Visivo e Sonoro</h3>

            <div class="form-group">
                <label class="required">Concept Visivo e Palette Cromatica (max 1500 caratteri)</label>
                <textarea id="visualConcept" maxlength="1500" data-maxchars="1500" rows="5">${formData.visualConcept || ''}</textarea>
                <div class="char-counter" id="visualConcept-counter">0 / 1500</div>
            </div>

            <div class="form-group">
                <label class="required">Design Sonoro e Musicale (max 1000 caratteri)</label>
                <textarea id="soundDesign" maxlength="1000" data-maxchars="1000" rows="4">${formData.soundDesign || ''}</textarea>
                <div class="char-counter" id="soundDesign-counter">0 / 1000</div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Piano di Sviluppo</h3>
            
            <div id="developmentPlanTable"></div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Team Creativo e Ruoli</h3>
            
            <div id="creativeTeamTable"></div>
            <button type="button" class="btn btn-small" onclick="addTeamMember()">➕ Aggiungi Membro del Team</button>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Sostenibilità Ambientale</h3>

            <div class="form-group">
                <label class="required">Misure per la Sostenibilità Ambientale (max 1500 caratteri)</label>
                <textarea id="sustainability" maxlength="1500" data-maxchars="1500" rows="5">${formData.sustainability || ''}</textarea>
                <div class="char-counter" id="sustainability-counter">0 / 1500</div>
                <small style="color: var(--text-secondary);">Descrivere strategie per ridurre l'impatto ambientale della produzione</small>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Strategie di Inclusione e Diversità</h3>

            <div class="form-group">
                <label class="required">Approccio a Inclusione, Diversità e Rappresentatività (max 1500 caratteri)</label>
                <textarea id="inclusion" maxlength="1500" data-maxchars="1500" rows="5">${formData.inclusion || ''}</textarea>
                <div class="char-counter" id="inclusion-counter">0 / 1500</div>
                <small style="color: var(--text-secondary);">Descrivere come il progetto promuove inclusione sia nel contenuto che nel team</small>
            </div>

            <div class="form-group">
                <label class="required">Misure per l'Equilibrio di Genere (max 1000 caratteri)</label>
                <textarea id="genderBalance" maxlength="1000" data-maxchars="1000" rows="4">${formData.genderBalance || ''}</textarea>
                <div class="char-counter" id="genderBalance-counter">0 / 1000</div>
            </div>

            ${renderNavigation(3)}
        </div>
    `;
}

// Section 4: Additional Data
function renderSection4() {
    return `
        <div class="form-section active">
            <h2>📊 Sezione 4: Modulo C - Dati Aggiuntivi</h2>
            
            <h3 style="color: var(--secondary-color);">Informazioni Tecniche Specifiche per Categoria</h3>
            
            <div id="categorySpecificFields"></div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Piattaforme Target</h3>
            
            <div class="checkbox-group">
                <div class="checkbox-option">
                    <input type="checkbox" id="platform1" ${formData.platforms?.includes('pc') ? 'checked' : ''}>
                    <label for="platform1">PC/Mac Desktop</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform2" ${formData.platforms?.includes('console') ? 'checked' : ''}>
                    <label for="platform2">Console (PlayStation, Xbox, Nintendo)</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform3" ${formData.platforms?.includes('mobile') ? 'checked' : ''}>
                    <label for="platform3">Mobile (iOS, Android)</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform4" ${formData.platforms?.includes('web') ? 'checked' : ''}>
                    <label for="platform4">Web Browser</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform5" ${formData.platforms?.includes('vr') ? 'checked' : ''}>
                    <label for="platform5">VR/AR (Oculus, HTC Vive, etc.)</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform6" ${formData.platforms?.includes('tv') ? 'checked' : ''}>
                    <label for="platform6">Smart TV/Streaming Platforms</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform7" ${formData.platforms?.includes('cinema') ? 'checked' : ''}>
                    <label for="platform7">Cinema/Theatrical</label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="platform8" ${formData.platforms?.includes('festival') ? 'checked' : ''}>
                    <label for="platform8">Festival Circuit</label>
                </div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Tecnologie Utilizzate</h3>

            <div class="form-group">
                <label class="required">Software Principale</label>
                <input type="text" id="mainSoftware" value="${formData.mainSoftware || ''}" 
                       placeholder="es: Unity, Unreal Engine, Adobe Premiere" required>
            </div>

            <div class="form-group">
                <label>Hardware Necessario</label>
                <input type="text" id="hardware" value="${formData.hardware || ''}" 
                       placeholder="es: Workstation GPU, Motion Capture">
            </div>

            <div class="form-group">
                <label>Servizi Cloud/Online</label>
                <input type="text" id="cloudServices" value="${formData.cloudServices || ''}" 
                       placeholder="es: AWS, Azure, Google Cloud">
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Requisiti Tecnici</h3>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Risoluzione Target</label>
                    <input type="text" id="resolution" value="${formData.resolution || ''}" 
                           placeholder="es: 4K, 1080p, 8K" required>
                </div>
                <div class="form-group">
                    <label class="required">Frame Rate</label>
                    <input type="text" id="frameRate" value="${formData.frameRate || ''}" 
                           placeholder="es: 24fps, 30fps, 60fps" required>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label>Codec Video</label>
                    <input type="text" id="videoCodec" value="${formData.videoCodec || ''}" 
                           placeholder="es: H.264, H.265, ProRes">
                </div>
                <div class="form-group">
                    <label>Codec Audio</label>
                    <input type="text" id="audioCodec" value="${formData.audioCodec || ''}" 
                           placeholder="es: AAC, Dolby Digital">
                </div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Formato di Distribuzione</h3>

            <div class="form-group">
                <label class="required">Formato Finale del Prodotto</label>
                <input type="text" id="finalFormat" value="${formData.finalFormat || ''}" 
                       placeholder="es: DCP, MP4, Executable" required>
            </div>

            <div class="form-group">
                <label class="required">Canali di Distribuzione Previsti</label>
                <textarea id="distributionChannels" rows="3">${formData.distributionChannels || ''}</textarea>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Localizzazione</h3>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Lingua Originale</label>
                    <input type="text" id="originalLanguage" value="${formData.originalLanguage || ''}" required>
                </div>
                <div class="form-group">
                    <label>Piano di Localizzazione</label>
                    <input type="text" id="localizationPlan" value="${formData.localizationPlan || ''}" 
                           placeholder="Lingue target, sottotitoli, doppiaggio">
                </div>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Accessibilità</h3>

            <div class="form-group">
                <label>Misure di Accessibilità per Utenti con Disabilità</label>
                <textarea id="accessibility" rows="4">${formData.accessibility || ''}</textarea>
                <small style="color: var(--text-secondary);">Sottotitoli, audio description, controlli alternativi, etc.</small>
            </div>

            ${renderNavigation(4)}
        </div>
    `;
}

// Section 5: Detailed Budget
function renderSection5() {
    return `
        <div class="form-section active">
            <h2>💰 Sezione 5: Tabella Budget Dettagliata</h2>
            
            <p style="margin-bottom: 2rem; color: var(--text-secondary);">
                Completare tutte le voci con importi in Dinheiros. Il totale deve corrispondere al budget dichiarato nel Modulo A.
            </p>

            <div id="detailedBudgetTable"></div>

            <div class="budget-summary" style="margin-top: 2rem;">
                <h3 style="color: var(--secondary-color); margin-bottom: 1rem;">Riepilogo Budget</h3>
                <div class="budget-row">
                    <span>Totale Progetto:</span>
                    <strong id="budgetTotal">0 Dinheiros</strong>
                </div>
                <div class="budget-row">
                    <span>Finanziamento Richiesto (60%):</span>
                    <strong id="budgetFinancing">0 Dinheiros</strong>
                </div>
                <div class="budget-row">
                    <span>Co-finanziamento (40%):</span>
                    <strong id="budgetCofinancing">0 Dinheiros</strong>
                </div>
            </div>

            ${renderNavigation(5)}
        </div>
    `;
}

// Section 6: Creative Dossier
function renderSection6() {
    return `
        <div class="form-section active">
            <h2>🎨 Sezione 6: Dossier Creativo - Template</h2>
            
            <div class="alert alert-info show">
                <strong>ℹ️ Informazione:</strong> Il dossier creativo deve essere preparato come documento separato (PDF). 
                Questo modulo fornisce la checklist e permette l'upload del documento.
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Struttura del Dossier Creativo</h3>
            
            <div style="background: var(--background); padding: 1.5rem; border-radius: 8px; margin: 1rem 0;">
                <h4 style="color: var(--primary-color);">Specifiche Tecniche del Dossier</h4>
                <ul style="margin-top: 1rem;">
                    <li><strong>Formato File:</strong> PDF (dimensione max 50MB)</li>
                    <li><strong>Risoluzione Immagini:</strong> Minimo 300 DPI</li>
                    <li><strong>Pagine Massime:</strong> 50 pagine (esclusi allegati multimediali)</li>
                    <li><strong>Lingua:</strong> Italiano (con possibili sezioni in inglese per materiali internazionali)</li>
                </ul>
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Checklist Dossier Creativo</h3>
            
            <ul class="checklist">
                <li ${formData.dossierCheck1 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck1" ${formData.dossierCheck1 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck1">Statement del direttore creativo incluso</label>
                </li>
                <li ${formData.dossierCheck2 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck2" ${formData.dossierCheck2 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck2">Mood board con almeno 10 riferimenti visivi</label>
                </li>
                <li ${formData.dossierCheck3 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck3" ${formData.dossierCheck3 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck3">Bible grafica completa</label>
                </li>
                <li ${formData.dossierCheck4 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck4" ${formData.dossierCheck4 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck4">Concept art dei personaggi principali</label>
                </li>
                <li ${formData.dossierCheck5 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck5" ${formData.dossierCheck5 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck5">Storyboard delle scene chiave</label>
                </li>
                <li ${formData.dossierCheck6 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck6" ${formData.dossierCheck6 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck6">Descrizione completa del gameplay (solo videogiochi)</label>
                </li>
                <li ${formData.dossierCheck7 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck7" ${formData.dossierCheck7 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck7">Mockup GUI/HUD (solo videogiochi)</label>
                </li>
                <li ${formData.dossierCheck8 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck8" ${formData.dossierCheck8 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck8">Concept musicale e sound design</label>
                </li>
                <li ${formData.dossierCheck9 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck9" ${formData.dossierCheck9 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck9">Materiali demo/prototipo (se disponibili)</label>
                </li>
                <li ${formData.dossierCheck10 ? 'class="checked"' : ''}>
                    <input type="checkbox" id="dossierCheck10" ${formData.dossierCheck10 ? 'checked' : ''} onchange="updateChecklist(this)">
                    <label for="dossierCheck10">Tutte le immagini a risoluzione minima 300 DPI</label>
                </li>
            </ul>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Upload Dossier Creativo</h3>
            
            <div class="file-upload" onclick="document.getElementById('dossierFile').click()">
                <input type="file" id="dossierFile" accept=".pdf" onchange="handleDossierUpload(this)">
                <p>📄 Cliccare per caricare il PDF del Dossier Creativo</p>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Formato: PDF | Dimensione max: 50MB</p>
            </div>
            
            <div id="dossierFileInfo" class="file-info" style="display: none;"></div>

            ${renderNavigation(6)}
        </div>
    `;
}

// Section 7: Rights Documentation
function renderSection7() {
    return `
        <div class="form-section active">
            <h2>⚖️ Sezione 7: Documentazione Diritti</h2>
            
            <div class="alert alert-info show">
                <strong>ℹ️ Informazione:</strong> Completare solo le sezioni applicabili al vostro progetto. 
                Tutti i contratti devono essere datati e firmati prima della scadenza del bando.
            </div>

            <div class="form-group">
                <label class="required">Tipo di Contratto</label>
                <div class="radio-group">
                    <div class="radio-option">
                        <input type="radio" name="contractType" id="contract1" value="opzione" 
                            ${formData.contractType === 'opzione' ? 'checked' : ''} onchange="updateContractFields()">
                        <div class="option-content">
                            <div class="option-title">Opzione A: Contratto di Opzione per Trasferimento Diritti</div>
                            <div class="option-description">Quando i diritti sono di proprietà di terzi e si acquisisce un'opzione</div>
                        </div>
                    </div>
                    <div class="radio-option">
                        <input type="radio" name="contractType" id="contract2" value="unilaterale"
                            ${formData.contractType === 'unilaterale' ? 'checked' : ''} onchange="updateContractFields()">
                        <div class="option-content">
                            <div class="option-title">Opzione B: Dichiarazione Unilaterale di Trasferimento Diritti</div>
                            <div class="option-description">Quando l'autore è anche il produttore, socio o dipendente dell'impresa</div>
                        </div>
                    </div>
                    <div class="radio-option">
                        <input type="radio" name="contractType" id="contract3" value="coproduzione"
                            ${formData.contractType === 'coproduzione' ? 'checked' : ''} onchange="updateContractFields()">
                        <div class="option-content">
                            <div class="option-title">Opzione C: Contratto di Co-produzione/Co-sviluppo</div>
                            <div class="option-description">In caso di collaborazione con altri soggetti</div>
                        </div>
                    </div>
                    <div class="radio-option">
                        <input type="radio" name="contractType" id="contract4" value="adattamento"
                            ${formData.contractType === 'adattamento' ? 'checked' : ''} onchange="updateContractFields()">
                        <div class="option-content">
                            <div class="option-title">Contratto Diritti di Adattamento</div>
                            <div class="option-description">Solo se il progetto è un adattamento di opera preesistente</div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="contractFields"></div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Upload Contratto</h3>
            
            <div class="file-upload" onclick="document.getElementById('contractFile').click()">
                <input type="file" id="contractFile" accept=".pdf" onchange="handleContractUpload(this)">
                <p>📄 Cliccare per caricare il contratto firmato (PDF)</p>
            </div>
            
            <div id="contractFileInfo" class="file-info" style="display: none;"></div>

            ${renderNavigation(7)}
        </div>
    `;
}

// Section 8: Company Documentation
function renderSection8() {
    return `
        <div class="form-section active">
            <h2>📑 Sezione 8: Documentazione Impresa Emergente</h2>
            
            <h3 style="color: var(--secondary-color);">Informazioni da Certificato Ufficiale</h3>

            <div class="form-row">
                <div class="form-group">
                    <label class="required">Numero Partita IVA</label>
                    <input type="text" id="doc8VAT" value="${formData.doc8VAT || ''}" 
                           pattern="[0-9]{11}" required>
                </div>
                <div class="form-group">
                    <label class="required">Data Apertura</label>
                    <input type="date" id="doc8OpenDate" value="${formData.doc8OpenDate || ''}" required>
                </div>
            </div>

            <div class="alert alert-warning show" style="margin-top: 1rem;">
                <strong>⚠️ Attenzione:</strong> La data di apertura dell'impresa deve essere inferiore a 12 mesi 
                dalla scadenza del bando per soddisfare i requisiti di elegibilità.
            </div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Certificato di Apertura Impresa</h3>
            
            <div class="file-upload" onclick="document.getElementById('certFile').click()">
                <input type="file" id="certFile" accept=".pdf" onchange="handleCertUpload(this)">
                <p>📄 Cliccare per caricare il Certificato di Apertura Impresa</p>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">
                    Allegare copia del certificato ufficiale di apertura Partita IVA o documento equivalente
                </p>
            </div>
            
            <div id="certFileInfo" class="file-info" style="display: none;"></div>

            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Revisione Finale</h3>
            
            <div class="alert alert-info show">
                <strong>✅ Completamento Candidatura:</strong> Prima di procedere alla finalizzazione, 
                assicurarsi che tutte le sezioni siano complete e tutti i documenti richiesti siano stati caricati.
            </div>

            ${renderNavigation(8)}
        </div>
    `;
}

// Render Navigation Buttons
function renderNavigation(sectionNumber) {
    let prevBtn = sectionNumber > 1 ? 
        `<button type="button" class="btn btn-secondary" onclick="previousSection()">⬅️ Precedente</button>` : 
        `<button type="button" class="btn btn-secondary" onclick="backToHome()">🏠 Home</button>`;
    
    let nextBtn = sectionNumber < totalSections ? 
        `<button type="button" class="btn" onclick="nextSection()">Avanti ➡️</button>` : 
        `<button type="button" class="btn btn-success" onclick="reviewApplication()">✅ Revisione Finale</button>`;
    
    return `
        <div class="form-navigation">
            <div>
                ${prevBtn}
                <button type="button" class="btn btn-secondary btn-small" onclick="saveDraft()" style="margin-left: 1rem;">
                    💾 Salva Bozza
                </button>
            </div>
            <div>
                ${nextBtn}
            </div>
        </div>
    `;
}

// Navigation Functions
function nextSection() {
    if (validateSection(currentSection)) {
        collectFormData();
        saveToLocalStorage();
        currentSection++;
        renderSection(currentSection);
        updateProgress();
        window.scrollTo(0, 0);
    }
}

function previousSection() {
    collectFormData();
    saveToLocalStorage();
    currentSection--;
    renderSection(currentSection);
    updateProgress();
    window.scrollTo(0, 0);
}

function backToHome() {
    if (confirm('Tornare alla pagina iniziale? I dati saranno salvati automaticamente.')) {
        collectFormData();
        saveToLocalStorage();
        document.getElementById('formContainer').innerHTML = '';
        document.getElementById('progressContainer').style.display = 'none';
        document.getElementById('homePage').style.display = 'block';
        currentSection = 0;
    }
}

// Update Progress Bar
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const percentage = (currentSection / totalSections) * 100;
    progressFill.style.width = percentage + '%';
    
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        const circle = step.querySelector('.step-circle');
        if (index + 1 < currentSection) {
            circle.classList.add('completed');
            circle.classList.remove('active');
        } else if (index + 1 === currentSection) {
            circle.classList.add('active');
            circle.classList.remove('completed');
        } else {
            circle.classList.remove('active', 'completed');
        }
    });
}

// Collect Form Data
function collectFormData() {
    // Collect all input, select, textarea values
    document.querySelectorAll('input, select, textarea').forEach(field => {
        if (field.type === 'checkbox') {
            formData[field.id] = field.checked;
        } else if (field.type === 'radio') {
            if (field.checked) {
                formData[field.name] = field.value;
            }
        } else if (field.type !== 'file') {
            formData[field.id] = field.value;
        }
    });
    
    // Collect platform checkboxes
    const platforms = [];
    if (document.getElementById('platform1')?.checked) platforms.push('pc');
    if (document.getElementById('platform2')?.checked) platforms.push('console');
    if (document.getElementById('platform3')?.checked) platforms.push('mobile');
    if (document.getElementById('platform4')?.checked) platforms.push('web');
    if (document.getElementById('platform5')?.checked) platforms.push('vr');
    if (document.getElementById('platform6')?.checked) platforms.push('tv');
    if (document.getElementById('platform7')?.checked) platforms.push('cinema');
    if (document.getElementById('platform8')?.checked) platforms.push('festival');
    formData.platforms = platforms;
}

// Populate Form Fields
function populateFormFields() {
    Object.keys(formData).forEach(key => {
        const field = document.getElementById(key);
        if (field) {
            if (field.type === 'checkbox') {
                field.checked = formData[key];
            } else if (field.type === 'radio') {
                if (field.value === formData[key]) {
                    field.checked = true;
                }
            } else if (field.type !== 'file') {
                field.value = formData[key] || '';
            }
        }
    });
}

// Setup Character Counters
function setupCharCounters() {
    document.querySelectorAll('textarea[data-maxchars]').forEach(textarea => {
        const maxChars = parseInt(textarea.dataset.maxchars);
        const counterId = textarea.id + '-counter';
        const counter = document.getElementById(counterId);
        
        if (counter) {
            const updateCounter = () => {
                const length = textarea.value.length;
                counter.textContent = `${length} / ${maxChars}`;
                
                if (length >= maxChars) {
                    counter.classList.add('error');
                    counter.classList.remove('warning');
                } else if (length >= maxChars * 0.9) {
                    counter.classList.add('warning');
                    counter.classList.remove('error');
                } else {
                    counter.classList.remove('warning', 'error');
                }
            };
            
            textarea.addEventListener('input', updateCounter);
            updateCounter();
        }
    });
}

// Calculate Financing (60% of total budget)
function calculateFinancing() {
    const total = parseFloat(document.getElementById('totalBudget')?.value || 0);
    const financing = Math.round(total * 0.6);
    const financingField = document.getElementById('requestedFinancing');
    if (financingField) {
        financingField.value = financing;
        formData.requestedFinancing = financing;
    }
}

// Validate Section
function validateSection(sectionNum) {
    const requiredFields = document.querySelectorAll('.form-section.active [required]');
    let isValid = true;
    let firstInvalidField = null;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--accent-color)';
            isValid = false;
            if (!firstInvalidField) {
                firstInvalidField = field;
            }
        } else {
            field.style.borderColor = 'var(--border-color)';
        }
    });
    
    if (!isValid) {
        showAlert('Per favore, completare tutti i campi obbligatori.', 'error');
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
    }
    
    return isValid;
}

// Show Alert
function showAlert(message, type = 'info') {
    const container = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} show`;
    alert.textContent = message;
    container.appendChild(alert);
    
    setTimeout(() => {
        alert.classList.remove('show');
        setTimeout(() => alert.remove(), 300);
    }, 5000);
}

// Save Draft
function saveDraft() {
    collectFormData();
    saveToLocalStorage();
    showAlert('Bozza salvata con successo!', 'success');
}

// Setup Conditional Fields (for Section 4)
function setupConditionalFields() {
    if (currentSection === 4) {
        updateCategorySpecificFields();
    }
    if (currentSection === 7) {
        updateContractFields();
    }
}

// Update Category Specific Fields
function updateCategorySpecificFields() {
    const container = document.getElementById('categorySpecificFields');
    if (!container) return;
    
    const category = formData.projectCategory;
    let html = '';
    
    if (category === 'cortometraggio') {
        html = `
            <div class="form-group">
                <label class="required">Tecnica di Ripresa</label>
                <input type="text" id="shootingTechnique" value="${formData.shootingTechnique || ''}" required>
            </div>
            <div class="form-group">
                <label class="required">Formato di Acquisizione</label>
                <input type="text" id="acquisitionFormat" value="${formData.acquisitionFormat || ''}" required>
            </div>
            <div class="form-group">
                <label>Attrezzatura Prevista</label>
                <textarea id="equipment" rows="3">${formData.equipment || ''}</textarea>
            </div>
        `;
    } else if (category === 'videogiochi') {
        html = `
            <div class="form-group">
                <label class="required">Engine di Sviluppo</label>
                <input type="text" id="gameEngine" value="${formData.gameEngine || ''}" 
                       placeholder="es: Unity, Unreal Engine, Godot" required>
            </div>
            <div class="form-group">
                <label class="required">Linguaggi di Programmazione</label>
                <input type="text" id="programmingLangs" value="${formData.programmingLangs || ''}" 
                       placeholder="es: C#, C++, Python" required>
            </div>
            <div class="form-group">
                <label class="required">Tipo di Interattività</label>
                <textarea id="interactivityType" rows="3" required>${formData.interactivityType || ''}</textarea>
            </div>
        `;
    } else if (category === 'serie') {
        html = `
            <div class="form-group">
                <label class="required">Tecnica di Animazione</label>
                <input type="text" id="animationTechnique" value="${formData.animationTechnique || ''}" 
                       placeholder="es: 2D, 3D, Stop Motion, Live Action" required>
            </div>
            <div class="form-group">
                <label class="required">Software di Produzione</label>
                <input type="text" id="productionSoftware" value="${formData.productionSoftware || ''}" 
                       placeholder="es: Toon Boom, Blender, Maya" required>
            </div>
            <div class="form-group">
                <label class="required">Durata Episodio</label>
                <input type="text" id="episodeDuration" value="${formData.episodeDuration || ''}" 
                       placeholder="es: 20 minuti" required>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

// Update Contract Fields (for Section 7)
function updateContractFields() {
    const container = document.getElementById('contractFields');
    if (!container) return;
    
    const type = formData.contractType;
    let html = '';
    
    if (type === 'opzione') {
        html = `
            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Contratto di Opzione per Trasferimento Diritti</h3>
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Optante (Impresa)</label>
                    <input type="text" id="optionGrantee" value="${formData.optionGrantee || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Concedente (Autore/Detentore)</label>
                    <input type="text" id="optionGrantor" value="${formData.optionGrantor || ''}" required>
                </div>
            </div>
            <div class="form-group">
                <label class="required">Oggetto dell'Opzione</label>
                <textarea id="optionObject" rows="3" required>${formData.optionObject || ''}</textarea>
            </div>
            <div class="form-group">
                <label class="required">Descrizione dell'Opera Originale</label>
                <textarea id="originalWorkDesc" rows="3" required>${formData.originalWorkDesc || ''}</textarea>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Durata Opzione (mesi)</label>
                    <input type="number" id="optionDuration" value="${formData.optionDuration || ''}" min="1" required>
                </div>
                <div class="form-group">
                    <label class="required">Compenso Opzione (Euro)</label>
                    <input type="number" id="optionFee" value="${formData.optionFee || ''}" min="0" step="0.01" required>
                </div>
            </div>
            <div class="form-group">
                <label class="required">Compenso Esercizio Opzione (Euro)</label>
                <input type="number" id="optionExerciseFee" value="${formData.optionExerciseFee || ''}" min="0" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Diritti Concessi</label>
                <div class="checkbox-group">
                    <div class="checkbox-option">
                        <input type="checkbox" id="rightAdapt" ${formData.rightAdapt ? 'checked' : ''}>
                        <label for="rightAdapt">Adattamento audiovisivo</label>
                    </div>
                    <div class="checkbox-option">
                        <input type="checkbox" id="rightGame" ${formData.rightGame ? 'checked' : ''}>
                        <label for="rightGame">Adattamento videoludico</label>
                    </div>
                    <div class="checkbox-option">
                        <input type="checkbox" id="rightDist" ${formData.rightDist ? 'checked' : ''}>
                        <label for="rightDist">Distribuzione</label>
                    </div>
                    <div class="checkbox-option">
                        <input type="checkbox" id="rightComm" ${formData.rightComm ? 'checked' : ''}>
                        <label for="rightComm">Commercializzazione</label>
                    </div>
                </div>
            </div>
        `;
    } else if (type === 'unilaterale') {
        html = `
            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Dichiarazione Unilaterale di Trasferimento Diritti</h3>
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Nome e Cognome</label>
                    <input type="text" id="declarantName" value="${formData.declarantName || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Ruolo nell'Impresa</label>
                    <input type="text" id="declarantRole" value="${formData.declarantRole || ''}" required>
                </div>
            </div>
            <div class="form-group">
                <label class="required">Quota Societaria (%)</label>
                <input type="number" id="declarantQuota" value="${formData.declarantQuota || ''}" 
                       min="0" max="100" step="0.01" required>
            </div>
            <div class="form-group">
                <label class="required">Descrizione dell'Opera</label>
                <textarea id="declarantWorkDesc" rows="4" required>${formData.declarantWorkDesc || ''}</textarea>
            </div>
            <div class="checkbox-group" style="margin-top: 1rem;">
                <div class="checkbox-option">
                    <input type="checkbox" id="declareAuthor" ${formData.declareAuthor ? 'checked' : ''} required>
                    <label for="declareAuthor"><strong>Dichiaro di essere l'autore originale dell'opera</strong></label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="declareTransfer" ${formData.declareTransfer ? 'checked' : ''} required>
                    <label for="declareTransfer"><strong>Dichiaro di trasferire tutti i diritti necessari all'impresa</strong></label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="declareNoOther" ${formData.declareNoOther ? 'checked' : ''} required>
                    <label for="declareNoOther"><strong>Dichiaro che non esistono altri titolari di diritti sull'opera</strong></label>
                </div>
                <div class="checkbox-option">
                    <input type="checkbox" id="declareRelease" ${formData.declareRelease ? 'checked' : ''} required>
                    <label for="declareRelease"><strong>Dichiaro di sollevare l'impresa da qualsiasi rivendicazione di terzi</strong></label>
                </div>
            </div>
        `;
    } else if (type === 'coproduzione') {
        html = `
            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Contratto di Co-produzione/Co-sviluppo</h3>
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Partner 1 (Impresa Richiedente)</label>
                    <input type="text" id="partner1Name" value="${formData.partner1Name || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Quota di Partecipazione (%)</label>
                    <input type="number" id="partner1Share" value="${formData.partner1Share || ''}" 
                           min="0" max="100" step="0.01" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Partner 2</label>
                    <input type="text" id="partner2Name" value="${formData.partner2Name || ''}" required>
                </div>
                <div class="form-group">
                    <label class="required">Quota di Partecipazione (%)</label>
                    <input type="number" id="partner2Share" value="${formData.partner2Share || ''}" 
                           min="0" max="100" step="0.01" required>
                </div>
            </div>
            <div class="form-group">
                <label class="required">Distribuzione dei Diritti</label>
                <textarea id="rightsDistribution" rows="4" required>${formData.rightsDistribution || ''}</textarea>
                <small style="color: var(--text-secondary);">Specificare come sono distribuiti i diritti tra i partner</small>
            </div>
            <div class="form-group">
                <label class="required">Responsabilità di Produzione</label>
                <textarea id="productionResponsibilities" rows="4" required>${formData.productionResponsibilities || ''}</textarea>
                <small style="color: var(--text-secondary);">Definire le responsabilità di ciascun partner</small>
            </div>
        `;
    } else if (type === 'adattamento') {
        html = `
            <h3 style="margin-top: 2rem; color: var(--secondary-color);">Contratto Diritti di Adattamento</h3>
            <div class="form-group">
                <label class="required">Opera Originale da Adattare</label>
                <input type="text" id="adaptWorkTitle" value="${formData.adaptWorkTitle || ''}" required>
            </div>
            <div class="form-group">
                <label class="required">Autore/Detentore Diritti Originali</label>
                <input type="text" id="adaptRightsHolder" value="${formData.adaptRightsHolder || ''}" required>
            </div>
            <div class="form-group">
                <label>Casa Editrice/Produttore Originale</label>
                <input type="text" id="adaptPublisher" value="${formData.adaptPublisher || ''}">
            </div>
            <div class="form-group">
                <label>Diritti di Adattamento Concessi</label>
                <div class="checkbox-group">
                    <div class="checkbox-option">
                        <input type="checkbox" id="adaptShort" ${formData.adaptShort ? 'checked' : ''}>
                        <label for="adaptShort">Adattamento per cortometraggio</label>
                    </div>
                    <div class="checkbox-option">
                        <input type="checkbox" id="adaptGame" ${formData.adaptGame ? 'checked' : ''}>
                        <label for="adaptGame">Adattamento per videogioco</label>
                    </div>
                    <div class="checkbox-option">
                        <input type="checkbox" id="adaptSeries" ${formData.adaptSeries ? 'checked' : ''}>
                        <label for="adaptSeries">Adattamento per serie</label>
                    </div>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="required">Compenso per Diritti (Euro)</label>
                    <input type="number" id="adaptFee" value="${formData.adaptFee || ''}" 
                           min="0" step="0.01" required>
                </div>
                <div class="form-group">
                    <label>Percentuale sui Ricavi (%)</label>
                    <input type="number" id="adaptRevenue" value="${formData.adaptRevenue || ''}" 
                           min="0" max="100" step="0.01">
                </div>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

// Dynamic Tables
function renderPartnersTable() {
    // Implementation for partners table
}

function addPartner() {
    showAlert('Funzione in sviluppo: Aggiungere soci', 'info');
}

function renderBudgetSummaryTable() {
    // Implementation for budget summary
}

function renderDevelopmentPlanTable() {
    // Implementation for development plan
}

function addTeamMember() {
    showAlert('Funzione in sviluppo: Aggiungere membro del team', 'info');
}

function renderDetailedBudgetTable() {
    // Implementation for detailed budget
}

// File Upload Handlers
function handleDossierUpload(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const info = document.getElementById('dossierFileInfo');
        info.innerHTML = `
            <strong>File caricato:</strong> ${file.name}<br>
            <strong>Dimensione:</strong> ${(file.size / 1024 / 1024).toFixed(2)} MB
        `;
        info.style.display = 'block';
        formData.dossierFileName = file.name;
        showAlert('File caricato con successo!', 'success');
    }
}

function handleContractUpload(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const info = document.getElementById('contractFileInfo');
        info.innerHTML = `
            <strong>File caricato:</strong> ${file.name}<br>
            <strong>Dimensione:</strong> ${(file.size / 1024 / 1024).toFixed(2)} MB
        `;
        info.style.display = 'block';
        formData.contractFileName = file.name;
        showAlert('File caricato con successo!', 'success');
    }
}

function handleCertUpload(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const info = document.getElementById('certFileInfo');
        info.innerHTML = `
            <strong>File caricato:</strong> ${file.name}<br>
            <strong>Dimensione:</strong> ${(file.size / 1024 / 1024).toFixed(2)} MB
        `;
        info.style.display = 'block';
        formData.certFileName = file.name;
        showAlert('File caricato con successo!', 'success');
    }
}

// Update Checklist
function updateChecklist(checkbox) {
    const li = checkbox.closest('li');
    if (checkbox.checked) {
        li.classList.add('checked');
    } else {
        li.classList.remove('checked');
    }
    formData[checkbox.id] = checkbox.checked;
}

// Review Application
function reviewApplication() {
    collectFormData();
    saveToLocalStorage();
    
    // Show review modal or page
    showAlert('Funzione di revisione finale in sviluppo. Tutti i dati sono stati salvati.', 'success');
}

// Modal Functions
function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

console.log('NABA Proddig 2025 - Sistema caricato con successo!');