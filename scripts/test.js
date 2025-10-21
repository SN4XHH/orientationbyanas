// Test JavaScript - Gestion du test de personnalité
// Test de Personnalité Professionnelle

class PersonalityTest {
    constructor() {
        this.currentQuestion = 0;
        this.answers = {};
        this.totalQuestions = 40;
        this.testData = this.initializeTestData();
        
        this.init();
    }

    init() {
        // TOUJOURS recommencer depuis la première question
        this.currentQuestion = 0;
        this.answers = {};
        App.clearLocalStorage('personalityTestProgress'); // Supprimer toute sauvegarde
        
        this.setupEventListeners();
        this.loadQuestion();
        this.updateProgress();
    }

    // Initialisation des données du test
    initializeTestData() {
        return {
            questions: [
                // Questions 1-10: Leadership & Management
                {
                    id: 1,
                    category: 'leadership',
                    text: "Ton équipe fait face à un problème urgent. Que fais-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je prends les devants et organise rapidement les tâches",
                        "Je propose une idée originale pour résoudre le problème",
                        "J'encourage les autres à garder leur calme et à communiquer",
                        "J'analyse les causes avant d'agir"
                    ]
                },
                {
                    id: 2,
                    category: 'leadership',
                    text: "Tu dois prendre une décision importante qui affecte toute l'équipe. Comment procèdes-tu ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je consulte rapidement l'équipe puis je décide",
                        "Je prends la décision seule et j'assume les conséquences",
                        "J'organise une réunion pour discuter avec tout le monde",
                        "J'étudie tous les détails avant de choisir"
                    ]
                },
                {
                    id: 3,
                    category: 'leadership',
                    text: "Un nouveau membre rejoint ton équipe. Comment l'intègres-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je lui donne directement des instructions claires",
                        "Je l'invite à partager ses idées dès le premier jour",
                        "Je le présente à chacun et je crée des liens",
                        "Je lui explique méthodiquement les processus"
                    ]
                },
                {
                    id: 4,
                    category: 'leadership',
                    text: "Face à une crise majeure, comment réagis-tu ?",
                    dimension: 'neuroticism',
                    options: [
                        "Je reste calme et je prends le contrôle de la situation",
                        "Je propose des solutions créatives pour sortir de la crise",
                        "Je rassure l'équipe et je maintiens la communication",
                        "J'analyse la situation étape par étape"
                    ]
                },
                {
                    id: 5,
                    category: 'leadership',
                    text: "Tu dois présenter une vision d'avenir à ton équipe. Comment t'y prends-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je présente un plan concret avec des étapes claires",
                        "Je partage une vision inspirante et innovante",
                        "J'écoute d'abord les aspirations de l'équipe",
                        "Je base ma présentation sur des données et analyses"
                    ]
                },
                {
                    id: 6,
                    category: 'leadership',
                    text: "Ton équipe traverse une période difficile. Comment la motives-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je donne l'exemple en travaillant encore plus dur",
                        "Je propose des projets stimulants et nouveaux",
                        "J'organise des moments de partage et de soutien",
                        "Je montre les résultats concrets de nos efforts"
                    ]
                },
                {
                    id: 7,
                    category: 'leadership',
                    text: "Tu dois organiser un projet complexe. Quelle est ta première action ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je définis immédiatement les rôles et responsabilités",
                        "Je lance un brainstorming pour explorer toutes les possibilités",
                        "Je réunis l'équipe pour créer une dynamique de groupe",
                        "Je commence par analyser tous les aspects du projet"
                    ]
                },
                {
                    id: 8,
                    category: 'leadership',
                    text: "Deux membres de ton équipe sont en conflit. Comment gères-tu la situation ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je prends une décision rapide pour mettre fin au conflit",
                        "Je propose une solution créative qui satisfait les deux parties",
                        "J'organise une médiation pour comprendre les deux points de vue",
                        "J'analyse les causes du conflit avant d'intervenir"
                    ]
                },
                {
                    id: 9,
                    category: 'leadership',
                    text: "Tu dois déléguer des tâches importantes. Comment choisis-tu les personnes ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je choisis les plus compétents, peu importe leur charge de travail",
                        "Je donne les tâches à ceux qui semblent les plus motivés",
                        "Je consulte chacun pour voir qui se sent prêt à assumer",
                        "J'analyse les compétences de chacun avant de décider"
                    ]
                },
                {
                    id: 10,
                    category: 'leadership',
                    text: "Une opportunité risquée mais prometteuse se présente. Que fais-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je saisis l'opportunité immédiatement, quitte à ajuster après",
                        "Je propose une approche innovante pour minimiser les risques",
                        "Je consulte l'équipe pour voir qui est prêt à prendre le risque",
                        "J'évalue soigneusement tous les risques avant de décider"
                    ]
                },

                // Questions 11-20: Analyse & Résolution de Problèmes
                {
                    id: 11,
                    category: 'analytical',
                    text: "Tu reçois un rapport avec des données complexes. Comment procèdes-tu ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je commence par identifier les points clés",
                        "Je cherche des patterns et des connexions inattendues",
                        "Je partage mes premières impressions avec l'équipe",
                        "Je lis méthodiquement chaque section dans l'ordre"
                    ]
                },
                {
                    id: 12,
                    category: 'analytical',
                    text: "Tu dois suivre un processus strict pour une tâche importante. Comment réagis-tu ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je respecte le processus à la lettre",
                        "Je cherche des moyens d'améliorer le processus",
                        "Je demande pourquoi chaque étape est nécessaire",
                        "J'analyse chaque étape pour comprendre sa logique"
                    ]
                },
                {
                    id: 13,
                    category: 'analytical',
                    text: "Un problème récurrent apparaît dans ton travail. Comment l'abordes-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je cherche immédiatement une solution définitive",
                        "Je propose une approche complètement nouvelle",
                        "Je demande l'avis de mes collègues sur le problème",
                        "J'analyse les causes profondes avant d'agir"
                    ]
                },
                {
                    id: 14,
                    category: 'analytical',
                    text: "Tu dois présenter des résultats à ton supérieur. Comment prépares-tu ta présentation ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je me concentre sur les faits et les chiffres concrets",
                        "Je cherche des angles originaux pour présenter les données",
                        "Je prépare une présentation interactive et engageante",
                        "Je structure ma présentation de manière logique et claire"
                    ]
                },
                {
                    id: 15,
                    category: 'analytical',
                    text: "Tu fais face à un puzzle complexe au travail. Comment t'y prends-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je commence par les éléments les plus évidents",
                        "Je cherche des connexions inattendues entre les éléments",
                        "Je demande de l'aide pour avoir une perspective différente",
                        "Je décompose le problème en parties plus petites"
                    ]
                },
                {
                    id: 16,
                    category: 'analytical',
                    text: "Tu dois apprendre une nouvelle technologie complexe. Quelle est ta approche ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je suis les tutoriels étape par étape",
                        "Je teste directement pour comprendre par moi-même",
                        "Je trouve quelqu'un qui peut m'expliquer",
                        "Je commence par comprendre la théorie avant la pratique"
                    ]
                },
                {
                    id: 17,
                    category: 'analytical',
                    text: "Une nouvelle méthode de travail est introduite. Comment réagis-tu ?",
                    dimension: 'openness',
                    options: [
                        "J'apprends rapidement la nouvelle méthode",
                        "Je cherche des moyens d'améliorer cette méthode",
                        "Je demande pourquoi cette méthode est meilleure",
                        "Je compare cette méthode avec l'ancienne"
                    ]
                },
                {
                    id: 18,
                    category: 'analytical',
                    text: "Tu dois vérifier un travail minutieux. Comment procèdes-tu ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je vérifie chaque détail avec attention",
                        "Je cherche des erreurs de manière créative",
                        "Je demande à quelqu'un d'autre de vérifier aussi",
                        "Je vérifie méthodiquement section par section"
                    ]
                },
                {
                    id: 19,
                    category: 'analytical',
                    text: "Tu dois organiser une grande quantité d'informations. Quelle est ta stratégie ?",
                    dimension: 'conscientiousness',
                    options: [
                        "Je crée immédiatement une structure claire",
                        "Je cherche des liens créatifs entre les informations",
                        "Je demande à l'équipe comment elle préfère organiser",
                        "Je commence par catégoriser logiquement les informations"
                    ]
                },
                {
                    id: 20,
                    category: 'analytical',
                    text: "Tu dois travailler dans un environnement bruyant. Comment gères-tu la situation ?",
                    dimension: 'neuroticism',
                    options: [
                        "Je m'adapte rapidement et je me concentre sur mon travail",
                        "Je trouve des moyens créatifs de me concentrer",
                        "Je demande un environnement plus calme",
                        "J'analyse comment minimiser les distractions"
                    ]
                },

                // Questions 21-30: Créativité & Innovation
                {
                    id: 21,
                    category: 'creative',
                    text: "Tu dois proposer une idée pour un nouveau projet. Comment procèdes-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je propose plusieurs idées originales et audacieuses",
                        "Je cherche l'inspiration dans des domaines différents",
                        "Je consulte l'équipe pour des idées collaboratives",
                        "J'analyse les besoins avant de proposer des solutions"
                    ]
                },
                {
                    id: 22,
                    category: 'creative',
                    text: "Une approche traditionnelle ne fonctionne plus. Que fais-tu ?",
                    dimension: 'openness',
                    options: [
                        "J'essaie immédiatement une approche complètement différente",
                        "Je combine plusieurs approches de manière innovante",
                        "Je demande à l'équipe de brainstormer ensemble",
                        "J'analyse pourquoi l'approche traditionnelle échoue"
                    ]
                },
                {
                    id: 23,
                    category: 'creative',
                    text: "Tu dois créer une présentation pour un client important. Comment t'y prends-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je crée une présentation visuellement impactante",
                        "Je cherche l'inspiration dans l'art et le design",
                        "Je rends la présentation interactive et engageante",
                        "Je structure la présentation de manière logique"
                    ]
                },
                {
                    id: 24,
                    category: 'creative',
                    text: "Tu dois résoudre un problème avec une solution visuelle. Quelle est ta approche ?",
                    dimension: 'openness',
                    options: [
                        "Je crée immédiatement plusieurs concepts visuels",
                        "Je cherche l'inspiration dans différents styles artistiques",
                        "Je consulte l'équipe pour des idées créatives",
                        "J'analyse d'abord les besoins visuels du projet"
                    ]
                },
                {
                    id: 25,
                    category: 'creative',
                    text: "Tu fais face à un défi qui semble impossible. Comment réagis-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je cherche des solutions complètement hors des sentiers battus",
                        "Je propose des approches créatives et innovantes",
                        "Je demande à l'équipe de réfléchir ensemble",
                        "Je décompose le problème en parties plus petites"
                    ]
                },
                {
                    id: 26,
                    category: 'creative',
                    text: "Tu dois collaborer avec des personnes de domaines très différents. Comment t'y prends-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je cherche des connexions créatives entre nos domaines",
                        "Je propose des méthodes de collaboration innovantes",
                        "Je crée un environnement de partage d'idées",
                        "J'analyse comment nos compétences se complètent"
                    ]
                },
                {
                    id: 27,
                    category: 'creative',
                    text: "Une nouvelle tendance émerge dans ton domaine. Comment réagis-tu ?",
                    dimension: 'openness',
                    options: [
                        "J'explore immédiatement cette tendance",
                        "Je cherche des moyens d'innover avec cette tendance",
                        "Je partage cette tendance avec l'équipe",
                        "J'analyse l'impact de cette tendance sur notre travail"
                    ]
                },
                {
                    id: 28,
                    category: 'creative',
                    text: "Tu dois raconter une histoire pour convaincre. Comment procèdes-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je crée une histoire captivante et émotionnelle",
                        "Je propose une approche narrative innovante",
                        "J'adapte mon histoire à mon auditoire",
                        "Je structure mon histoire de manière logique"
                    ]
                },
                {
                    id: 29,
                    category: 'creative',
                    text: "Tu vois une opportunité que personne d'autre ne voit. Que fais-tu ?",
                    dimension: 'openness',
                    options: [
                        "Je saisis l'opportunité immédiatement",
                        "Je développe une approche créative pour l'exploiter",
                        "Je partage cette opportunité avec l'équipe",
                        "J'analyse tous les aspects de cette opportunité"
                    ]
                },
                {
                    id: 30,
                    category: 'creative',
                    text: "Tu dois apprendre une nouvelle compétence créative. Quelle est ta approche ?",
                    dimension: 'openness',
                    options: [
                        "Je commence par expérimenter librement",
                        "Je cherche l'inspiration dans différents artistes",
                        "Je trouve un mentor qui peut me guider",
                        "Je commence par comprendre les bases théoriques"
                    ]
                },

                // Questions 31-40: Relations Interpersonnelles
                {
                    id: 31,
                    category: 'social',
                    text: "Tu dois travailler en équipe sur un projet important. Comment t'y prends-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je prends immédiatement un rôle de coordination",
                        "Je propose des idées créatives pour le projet",
                        "Je m'assure que tout le monde se sent inclus",
                        "J'analyse les compétences de chacun pour organiser le travail"
                    ]
                },
                {
                    id: 32,
                    category: 'social',
                    text: "Tu dois présenter tes idées devant un grand groupe. Comment te prépares-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je me concentre sur la clarté de mon message",
                        "Je prépare une présentation visuellement impactante",
                        "Je pratique en imaginant les réactions du public",
                        "Je structure ma présentation de manière logique"
                    ]
                },
                {
                    id: 33,
                    category: 'social',
                    text: "Un collègue semble avoir des difficultés personnelles. Comment réagis-tu ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je lui propose immédiatement mon aide",
                        "Je cherche des moyens créatifs de le soutenir",
                        "Je l'écoute attentivement et je comprends sa situation",
                        "J'analyse comment ses difficultés affectent le travail"
                    ]
                },
                {
                    id: 34,
                    category: 'social',
                    text: "Tu es en désaccord avec un collègue sur une décision importante. Comment gères-tu la situation ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je défends fermement ma position",
                        "Je propose une solution créative qui satisfait les deux parties",
                        "Je cherche un compromis qui respecte les deux points de vue",
                        "J'analyse les arguments de chacun avant de décider"
                    ]
                },
                {
                    id: 35,
                    category: 'social',
                    text: "Un nouveau collègue a besoin d'aide pour s'adapter. Comment l'aides-tu ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je lui donne immédiatement tous les conseils nécessaires",
                        "Je propose des méthodes créatives pour s'adapter",
                        "Je l'accompagne personnellement dans son intégration",
                        "J'analyse ses besoins spécifiques avant de l'aider"
                    ]
                },
                {
                    id: 36,
                    category: 'social',
                    text: "Tu sens qu'un collègue est frustré mais ne le dit pas. Comment réagis-tu ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je lui demande directement ce qui ne va pas",
                        "Je cherche des moyens créatifs de le faire parler",
                        "Je l'écoute attentivement et je comprends ses émotions",
                        "J'analyse les signaux non verbaux pour comprendre"
                    ]
                },
                {
                    id: 37,
                    category: 'social',
                    text: "Tu participes à un événement de networking. Comment t'y prends-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je me présente activement à de nombreuses personnes",
                        "Je cherche des connexions créatives et originales",
                        "Je me concentre sur des conversations profondes",
                        "J'analyse les personnes les plus intéressantes à rencontrer"
                    ]
                },
                {
                    id: 38,
                    category: 'social',
                    text: "Tu dois expliquer une tâche complexe à un collègue. Comment procèdes-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je donne des instructions claires et directes",
                        "Je propose des méthodes créatives pour expliquer",
                        "Je m'assure qu'il comprend en posant des questions",
                        "Je structure mon explication de manière logique"
                    ]
                },
                {
                    id: 39,
                    category: 'social',
                    text: "Un collègue fait des erreurs répétées. Comment l'aides-tu ?",
                    dimension: 'agreeableness',
                    options: [
                        "Je lui donne des conseils pratiques immédiatement",
                        "Je propose des méthodes créatives pour éviter les erreurs",
                        "Je l'encourage et je le soutiens avec patience",
                        "J'analyse les causes de ses erreurs avant de l'aider"
                    ]
                },
                {
                    id: 40,
                    category: 'social',
                    text: "Tu dois organiser un événement d'équipe. Comment t'y prends-tu ?",
                    dimension: 'extraversion',
                    options: [
                        "Je prends immédiatement la direction de l'organisation",
                        "Je propose des idées créatives et originales",
                        "Je consulte l'équipe pour créer un événement inclusif",
                        "J'analyse les besoins de l'équipe avant d'organiser"
                    ]
                }
            ]
        };
    }

    // Configuration des événements
    setupEventListeners() {
        document.getElementById('nextQuestion')?.addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevQuestion')?.addEventListener('click', () => this.prevQuestion());
    }

    // Chargement d'une question
    loadQuestion() {
        const question = this.testData.questions[this.currentQuestion];
        const container = document.getElementById('questionContainer');
        
        if (!question || !container) return;

        container.innerHTML = `
            <div class="question-title">${question.text}</div>
            <div class="question-options">
                ${this.generateOptions(question)}
            </div>
        `;

        // Ajouter les événements aux options
        container.querySelectorAll('.option-card').forEach((option, index) => {
            option.addEventListener('click', () => this.selectAnswer(index + 1));
        });

        // Restaurer la réponse si elle existe
        if (this.answers[question.id]) {
            const selectedOption = container.querySelector(`[data-value="${this.answers[question.id]}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
            }
        }

        this.updateNavigation();
    }

    // Génération des options de réponse
    generateOptions(question) {
        return question.options.map((option, index) => `
            <div class="option-card" data-value="${index + 1}">
                <div class="option-number">${index + 1}</div>
                <div class="option-content">
                    <div class="option-text">${option}</div>
                </div>
                <div class="option-check">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20 6L9 17l-5-5"/>
                    </svg>
                </div>
            </div>
        `).join('');
    }

    // Sélection d'une réponse
    selectAnswer(value) {
        const question = this.testData.questions[this.currentQuestion];
        this.answers[question.id] = value;
        
        // Mettre à jour l'affichage
        document.querySelectorAll('.option-card').forEach(option => {
            option.classList.remove('selected');
        });
        
        const selectedOption = document.querySelector(`[data-value="${value}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }

        this.updateNavigation();
    }

    // Question suivante
    nextQuestion() {
        const question = this.testData.questions[this.currentQuestion];
        
        // Vérifier si la question actuelle est répondue
        if (!this.answers[question.id]) {
            App.showAlert('Veuillez répondre à cette question avant de continuer.', 'warning');
            return;
        }

        if (this.currentQuestion < this.totalQuestions - 1) {
            this.currentQuestion++;
            this.loadQuestion();
            this.updateProgress();
        } else {
            this.completeTest();
        }
    }

    // Question précédente
    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.loadQuestion();
            this.updateProgress();
        }
    }

    // Mise à jour de la navigation
    updateNavigation() {
        const nextBtn = document.getElementById('nextQuestion');
        const prevBtn = document.getElementById('prevQuestion');
        
        if (nextBtn) {
            const question = this.testData.questions[this.currentQuestion];
            nextBtn.disabled = !this.answers[question.id];
            
            if (this.currentQuestion === this.totalQuestions - 1) {
                nextBtn.innerHTML = 'Terminer le test <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
            } else {
                nextBtn.innerHTML = 'Suivant <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
            }
        }
        
        if (prevBtn) {
            prevBtn.disabled = this.currentQuestion === 0;
        }
    }

    // Mise à jour de la progression
    updateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (progressFill && progressText) {
            const progress = ((this.currentQuestion + 1) / this.totalQuestions) * 100;
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `Question ${this.currentQuestion + 1} sur ${this.totalQuestions}`;
        }
    }

    // Terminer le test
    completeTest() {
        // Vérifier que toutes les questions sont répondues
        const unansweredQuestions = this.testData.questions.filter(q => !this.answers[q.id]);
        
        if (unansweredQuestions.length > 0) {
            App.showAlert(`Veuillez répondre à toutes les questions avant de terminer le test. Il reste ${unansweredQuestions.length} question(s) sans réponse.`, 'error');
            return;
        }

        // Afficher l'écran de chargement
        this.showLoadingScreen();
        
        // Simuler l'analyse pendant 3 secondes
        setTimeout(() => {
            // Calculer le résultat final (nombre entre 1 et 8)
            const result = this.calculateFinalResult();
            
            // Sauvegarder les résultats
            App.saveToLocalStorage('personalityTestResults', {
                answers: this.answers,
                result: result,
                completedAt: new Date().toISOString()
            });
            
            // Nettoyer la progression pour le prochain test
            App.clearLocalStorage('personalityTestProgress');
            
            // Rediriger vers la page de résultats
            window.location.href = 'results.html';
        }, 3000);
    }

    // Calcul du résultat final (nombre entre 1 et 8)
    calculateFinalResult() {
        // Logique simplifiée pour déterminer le profil
        // Compter les réponses par type
        let leadershipScore = 0;    // 1 - DG
        let financeScore = 0;       // 2 - Financier
        let hrScore = 0;            // 3 - RH
        let salesScore = 0;         // 4 - Commercial
        let marketingScore = 0;     // 5 - Marketing
        let operationsScore = 0;    // 6 - Production
        let itScore = 0;            // 7 - IT
        let adminScore = 0;         // 8 - Admin
        
        // Analyser les réponses (logique simplifiée basée sur les questions)
        Object.entries(this.answers).forEach(([questionId, answer]) => {
            const qId = parseInt(questionId);
            
            // Questions de leadership (1, 3, 6, 31, 40)
            if ([1, 3, 6, 31, 40].includes(qId)) {
                leadershipScore += answer;
            }
            // Questions financières (2, 11, 14, 18, 19)
            else if ([2, 11, 14, 18, 19].includes(qId)) {
                financeScore += answer;
            }
            // Questions RH (8, 9, 33, 34, 39)
            else if ([8, 9, 33, 34, 39].includes(qId)) {
                hrScore += answer;
            }
            // Questions commerciales (4, 28, 32, 37, 38)
            else if ([4, 28, 32, 37, 38].includes(qId)) {
                salesScore += answer;
            }
            // Questions marketing (5, 21, 22, 23, 29)
            else if ([5, 21, 22, 23, 29].includes(qId)) {
                marketingScore += answer;
            }
            // Questions production (7, 12, 15, 16, 20)
            else if ([7, 12, 15, 16, 20].includes(qId)) {
                operationsScore += answer;
            }
            // Questions IT (10, 13, 17, 24, 30)
            else if ([10, 13, 17, 24, 30].includes(qId)) {
                itScore += answer;
            }
            // Questions administratives (25, 26, 27, 35, 36)
            else if ([25, 26, 27, 35, 36].includes(qId)) {
                adminScore += answer;
            }
        });
        
        // Déterminer le score maximum
        const scores = [
            leadershipScore, financeScore, hrScore, salesScore, 
            marketingScore, operationsScore, itScore, adminScore
        ];
        
        const maxScore = Math.max(...scores);
        const result = scores.indexOf(maxScore) + 1; // +1 car les indices commencent à 0
        
        return result;
    }

    // Affichage de l'écran de chargement
    showLoadingScreen() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'flex';
            this.animateLoadingProgress();
        }
    }

    // Animation de la barre de progression
    animateLoadingProgress() {
        const loadingFill = document.getElementById('loadingFill');
        const loadingText = document.getElementById('loadingText');
        
        if (!loadingFill || !loadingText) return;

        const messages = [
            'Analyse des réponses...',
            'Calcul du profil...',
            'Finalisation...'
        ];

        let progress = 0;
        let messageIndex = 0;

        const interval = setInterval(() => {
            progress += 33;
            loadingFill.style.width = `${progress}%`;
            
            if (messageIndex < messages.length) {
                loadingText.textContent = messages[messageIndex];
                messageIndex++;
            }

            if (progress >= 100) {
                clearInterval(interval);
            }
        }, 1000);
    }
}

// Initialiser le test quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('test.html')) {
        new PersonalityTest();
    }
});

// Export pour utilisation dans d'autres modules
window.PersonalityTest = PersonalityTest;