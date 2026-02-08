        // ==================== ESTADO GLOBAL ====================
        const AppState = {
            currentUser: null,
            karts: [],
            registrations: [],
            breakdowns: [],
            batteries: [],
            isOnline: navigator.onLine,
            currentView: 'login',
            selectedKart: null,
            selectedPeriod: 'hoje',
            activeTab: 'overview',
            showBreakdownForm: false,
            showSuccessMessage: false,
            formData: {
                firstName: '',
                lastName: '',
                phone: '',
                kartNumber: null
            },
            breakdownForm: {
                kartNumber: '',
                issue: '',
                description: '',
                breakdownDate: new Date().toISOString().split('T')[0]
            }
        };

        // ==================== ÍCONES SVG ====================
        const Icons = {
            users: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
            wrench: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
            trendingUp: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
            zap: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
            logOut: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
            plus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
            checkCircle: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
            alertCircle: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
            activity: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
            clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
            x: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
            download: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
            chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
        };

        // ==================== FUNÇÕES DE UTILIDADE ====================
        function saveToLocalStorage() {
            localStorage.setItem('competikar_karts', JSON.stringify(AppState.karts));
            localStorage.setItem('competikar_registrations', JSON.stringify(AppState.registrations));
            localStorage.setItem('competikar_breakdowns', JSON.stringify(AppState.breakdowns));
            localStorage.setItem('competikar_batteries', JSON.stringify(AppState.batteries));
        }

        function loadFromLocalStorage() {
            const savedKarts = localStorage.getItem('competikar_karts');
            const savedRegistrations = localStorage.getItem('competikar_registrations');
            const savedBreakdowns = localStorage.getItem('competikar_breakdowns');
            const savedBatteries = localStorage.getItem('competikar_batteries');

            if (savedKarts) {
                AppState.karts = JSON.parse(savedKarts);
            } else {
                // Inicializar com 30 karts
                AppState.karts = Array.from({ length: 30 }, (_, i) => ({
                    id: i + 1,
                    number: i + 1,
                    status: 'available',
                    totalHours: 0,
                    totalRides: 0
                }));
            }

            if (savedRegistrations) AppState.registrations = JSON.parse(savedRegistrations);
            if (savedBreakdowns) AppState.breakdowns = JSON.parse(savedBreakdowns);
            if (savedBatteries) AppState.batteries = JSON.parse(savedBatteries);
        }

        function formatDate(date) {
            return new Date(date).toLocaleDateString('pt-BR');
        }

        function formatTime(date) {
            return new Date(date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        }

        function formatDateTime(date) {
            return new Date(date).toLocaleString('pt-BR');
        }

        function exportReport(type) {
            let data = [];
            let filename = '';

            switch(type) {
                case 'registrations':
                    data = AppState.registrations;
                    filename = 'relatorio-cadastros.json';
                    break;
                case 'breakdowns':
                    data = AppState.breakdowns;
                    filename = 'relatorio-quebras.json';
                    break;
                case 'karts':
                    data = AppState.karts;
                    filename = 'relatorio-karts.json';
                    break;
            }

            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();
            URL.revokeObjectURL(url);
        }

        // ==================== COMPONENTES ====================
        function LoginScreen() {
            return `
                <div class="min-h-screen gradient-bg flex items-center justify-center p-6 relative overflow-hidden">
                    <!-- Background decorativo -->
                    <div class="absolute inset-0 opacity-10">
                        <div class="absolute top-20 left-10 w-64 h-64 bg-orange-500 rounded-full blur-3xl"></div>
                        <div class="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
                    </div>

                    <div class="relative z-10 w-full max-w-5xl">
                        <!-- Logo e Header -->
                        <div class="text-center mb-12 animate-fade-in">
                            <div class="inline-block bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-3xl shadow-2xl mb-6 transform hover:scale-105 transition-transform duration-300">
                                <div class="w-20 h-20 text-white">${Icons.zap}</div>
                            </div>
                            <h1 class="text-7xl font-black text-white mb-3 tracking-tight">
                                COMPETIKAR
                            </h1>
                            <p class="text-2xl text-blue-200 font-light tracking-wide">Sistema de Gerenciamento</p>
                            
                            <!-- Status Online/Offline -->
                            <div class="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism">
                                <div class="relative w-3 h-3 rounded-full ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}">
                                    <div class="absolute inset-0 rounded-full status-pulse ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}"></div>
                                </div>
                                <span class="text-white text-sm font-medium">
                                    ${AppState.isOnline ? 'Sistema Online' : 'Modo Offline'}
                                </span>
                            </div>
                        </div>

                        <!-- Cards de Login -->
                        <div class="grid md:grid-cols-3 gap-6">
                            <div onclick="handleLogin('recepcao')" class="group relative glassmorphism rounded-2xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-white/20 border-2 border-white/20 hover:border-white hover:shadow-2xl">
                                <div class="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl inline-block mb-4 transform transition-transform duration-300 group-hover:rotate-3">
                                    <div class="text-white w-12 h-12">${Icons.users}</div>
                                </div>
                                <h3 class="text-2xl font-bold text-white mb-2 tracking-wide">RECEPÇÃO</h3>
                                <p class="text-blue-200 text-sm leading-relaxed">Cadastro de pilotos e gestão de baterias</p>
                                
                                <div class="mt-6 flex items-center gap-2 text-orange-400 font-semibold">
                                    <span>Acessar</span>
                                    <div class="w-5 h-5 transform transition-transform group-hover:translate-x-2">${Icons.chevronRight}</div>
                                </div>
                            </div>
                            
                            <div onclick="handleLogin('oficina')" class="group relative glassmorphism rounded-2xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-white/20 border-2 border-white/20 hover:border-white hover:shadow-2xl">
                                <div class="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-xl inline-block mb-4 transform transition-transform duration-300 group-hover:rotate-3">
                                    <div class="text-white w-12 h-12">${Icons.wrench}</div>
                                </div>
                                <h3 class="text-2xl font-bold text-white mb-2 tracking-wide">OFICINA</h3>
                                <p class="text-blue-200 text-sm leading-relaxed">Controle de karts e manutenção</p>
                                
                                <div class="mt-6 flex items-center gap-2 text-orange-400 font-semibold">
                                    <span>Acessar</span>
                                    <div class="w-5 h-5 transform transition-transform group-hover:translate-x-2">${Icons.chevronRight}</div>
                                </div>
                            </div>
                            
                            <div onclick="handleLogin('master')" class="group relative glassmorphism rounded-2xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-white/20 border-2 border-white/20 hover:border-white hover:shadow-2xl">
                                <div class="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl inline-block mb-4 transform transition-transform duration-300 group-hover:rotate-3">
                                    <div class="text-white w-12 h-12">${Icons.trendingUp}</div>
                                </div>
                                <h3 class="text-2xl font-bold text-white mb-2 tracking-wide">MASTER</h3>
                                <p class="text-blue-200 text-sm leading-relaxed">Relatórios e análise completa</p>
                                
                                <div class="mt-6 flex items-center gap-2 text-orange-400 font-semibold">
                                    <span>Acessar</span>
                                    <div class="w-5 h-5 transform transition-transform group-hover:translate-x-2">${Icons.chevronRight}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        function ReceptionDashboard() {
            const availableKarts = AppState.karts.filter(k => k.status === 'available');
            const today = formatDate(new Date());
            
            // Encontrar ou criar bateria atual
            let currentBattery = AppState.batteries.find(b => b.date === today && b.status === 'active');
            if (!currentBattery) {
                currentBattery = {
                    id: Date.now(),
                    date: today,
                    startTime: formatTime(new Date()),
                    status: 'active',
                    registrations: []
                };
                AppState.batteries.push(currentBattery);
                saveToLocalStorage();
            }

            const currentBatteryRegistrations = AppState.registrations.filter(r => r.batteryId === currentBattery.id);

            return `
                <div class="min-h-screen gradient-bg p-6">
                    <!-- Header -->
                    <div class="mb-8 flex justify-between items-start flex-wrap gap-4">
                        <div>
                            <h1 class="text-5xl font-black text-white mb-2 tracking-tight">RECEPÇÃO</h1>
                            <p class="text-blue-200 text-lg">Cadastro de Pilotos</p>
                        </div>
                        <div class="flex gap-3">
                            <div class="glassmorphism px-4 py-2 rounded-xl flex items-center gap-2">
                                <div class="relative w-2 h-2 rounded-full ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}">
                                    <div class="absolute inset-0 rounded-full status-pulse ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}"></div>
                                </div>
                                <span class="text-white text-sm">${AppState.isOnline ? 'Online' : 'Offline'}</span>
                            </div>
                            <button onclick="handleLogout()" class="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all duration-300 transform hover:scale-105 btn-primary">
                                <div class="w-5 h-5">${Icons.logOut}</div>
                                Sair
                            </button>
                        </div>
                    </div>

                    <div class="grid lg:grid-cols-3 gap-6">
                        <!-- Formulário de Cadastro -->
                        <div class="lg:col-span-2">
                            <div class="glassmorphism rounded-2xl p-8">
                                <h2 class="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl">
                                        <div class="w-6 h-6 text-white">${Icons.plus}</div>
                                    </div>
                                    Novo Cadastro
                                </h2>
                                
                                <form onsubmit="handleRegistrationSubmit(event)" class="space-y-6">
                                    <div class="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-white font-semibold mb-2 text-sm tracking-wide">NOME *</label>
                                            <input type="text" id="firstName" value="${AppState.formData.firstName}" 
                                                   class="w-full bg-white/20 border-2 border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-all text-lg font-medium"
                                                   placeholder="Digite o nome" required>
                                        </div>
                                        
                                        <div>
                                            <label class="block text-white font-semibold mb-2 text-sm tracking-wide">SOBRENOME *</label>
                                            <input type="text" id="lastName" value="${AppState.formData.lastName}"
                                                   class="w-full bg-white/20 border-2 border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-all text-lg font-medium"
                                                   placeholder="Digite o sobrenome" required>
                                        </div>
                                    </div>

                                    <div>
                                        <label class="block text-white font-semibold mb-2 text-sm tracking-wide">TELEFONE *</label>
                                        <input type="tel" id="phone" value="${AppState.formData.phone}"
                                               class="w-full bg-white/20 border-2 border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 transition-all text-lg font-medium"
                                               placeholder="(00) 00000-0000" required>
                                    </div>

                                    <div>
                                        <label class="block text-white font-semibold mb-3 text-sm tracking-wide">ESCOLHA O KART *</label>
                                        <div class="grid grid-cols-6 gap-3">
                                            ${AppState.karts.map(kart => `
                                                <button type="button" onclick="selectKart(${kart.number})" 
                                                        ${kart.status !== 'available' ? 'disabled' : ''}
                                                        class="kart-btn aspect-square rounded-xl font-black text-2xl transition-all duration-300 shadow-lg
                                                        ${kart.status === 'available'
                                                            ? AppState.formData.kartNumber === kart.number
                                                                ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white scale-110 shadow-2xl'
                                                                : 'bg-white/20 text-white hover:bg-white/30'
                                                            : 'bg-gray-700 text-gray-500 cursor-not-allowed opacity-50'
                                                        }">
                                                    ${kart.number}
                                                </button>
                                            `).join('')}
                                        </div>
                                        <p class="text-blue-200 text-sm mt-3">
                                            Disponíveis: ${availableKarts.length} / ${AppState.karts.length}
                                        </p>
                                    </div>

                                    <button type="submit" class="btn-primary w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-xl font-black text-xl tracking-wide transition-all duration-300 shadow-2xl flex items-center justify-center gap-3">
                                        <div class="w-6 h-6">${Icons.checkCircle}</div>
                                        CADASTRAR PILOTO
                                    </button>
                                </form>
                            </div>
                        </div>

                        <!-- Painel Lateral -->
                        <div class="space-y-6">
                            <!-- Bateria Atual -->
                            <div class="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                                <h3 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <div class="w-5 h-5 text-orange-400">${Icons.activity}</div>
                                    Bateria Atual
                                </h3>
                                <div class="space-y-3">
                                    <div class="flex justify-between items-center">
                                        <span class="text-blue-200 text-sm">Início</span>
                                        <span class="text-white font-bold">${currentBattery.startTime}</span>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <span class="text-blue-200 text-sm">Pilotos</span>
                                        <span class="text-white font-bold text-2xl">${currentBatteryRegistrations.length}</span>
                                    </div>
                                    <button onclick="finishBattery()" class="btn-primary w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold transition-all duration-300 mt-4">
                                        Finalizar Bateria
                                    </button>
                                </div>
                            </div>

                            <!-- Últimos Cadastros -->
                            <div class="glassmorphism rounded-2xl p-6">
                                <h3 class="text-xl font-bold text-white mb-4">Últimos Cadastros</h3>
                                <div class="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                                    ${currentBatteryRegistrations.slice(-5).reverse().map(reg => `
                                        <div class="bg-white/10 rounded-xl p-3 border border-white/10">
                                            <div class="flex justify-between items-start mb-1">
                                                <span class="text-white font-bold">${reg.firstName} ${reg.lastName}</span>
                                                <span class="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">#${reg.kartNumber}</span>
                                            </div>
                                            <p class="text-blue-200 text-xs">${reg.phone}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Mensagem de Sucesso -->
                    ${AppState.showSuccessMessage ? `
                        <div class="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                            <div class="bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce-in">
                                <div class="w-8 h-8">${Icons.checkCircle}</div>
                                <span class="text-2xl font-bold">Cadastro realizado!</span>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        function WorkshopDashboard() {
            const activeBreakdowns = AppState.breakdowns.filter(b => b.status === 'broken');
            const repairedBreakdowns = AppState.breakdowns.filter(b => b.status === 'repaired');

            return `
                <div class="min-h-screen gradient-bg p-6">
                    <!-- Header -->
                    <div class="mb-8 flex justify-between items-start flex-wrap gap-4">
                        <div>
                            <h1 class="text-5xl font-black text-white mb-2 tracking-tight">OFICINA</h1>
                            <p class="text-blue-200 text-lg">Gestão e Manutenção de Karts</p>
                        </div>
                        <div class="flex gap-3">
                            <div class="glassmorphism px-4 py-2 rounded-xl flex items-center gap-2">
                                <div class="relative w-2 h-2 rounded-full ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}">
                                    <div class="absolute inset-0 rounded-full status-pulse ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}"></div>
                                </div>
                                <span class="text-white text-sm">${AppState.isOnline ? 'Online' : 'Offline'}</span>
                            </div>
                            <button onclick="handleLogout()" class="btn-primary bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all duration-300">
                                <div class="w-5 h-5">${Icons.logOut}</div>
                                Sair
                            </button>
                        </div>
                    </div>

                    <div class="grid lg:grid-cols-3 gap-6">
                        <!-- Status dos Karts -->
                        <div class="lg:col-span-2 space-y-6">
                            <!-- Cards de Status -->
                            <div class="grid md:grid-cols-3 gap-4">
                                <div class="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-md rounded-xl p-6 border border-green-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-green-400">${Icons.checkCircle}</div>
                                        <span class="text-green-200 font-semibold">Disponíveis</span>
                                    </div>
                                    <p class="text-4xl font-black text-white">${AppState.karts.filter(k => k.status === 'available').length}</p>
                                </div>

                                <div class="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-md rounded-xl p-6 border border-blue-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-blue-400">${Icons.activity}</div>
                                        <span class="text-blue-200 font-semibold">Em Uso</span>
                                    </div>
                                    <p class="text-4xl font-black text-white">${AppState.karts.filter(k => k.status === 'in_use').length}</p>
                                </div>

                                <div class="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur-md rounded-xl p-6 border border-red-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-red-400">${Icons.alertCircle}</div>
                                        <span class="text-red-200 font-semibold">Com Problemas</span>
                                    </div>
                                    <p class="text-4xl font-black text-white">${AppState.karts.filter(k => k.status === 'broken').length}</p>
                                </div>
                            </div>

                            <!-- Grid de Karts -->
                            <div class="glassmorphism rounded-2xl p-6">
                                <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
                                    <h2 class="text-2xl font-bold text-white">Status da Frota</h2>
                                    <button onclick="showBreakdownModal()" class="btn-primary bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all duration-300">
                                        <div class="w-5 h-5">${Icons.alertCircle}</div>
                                        Reportar Quebra
                                    </button>
                                </div>

                                <div class="grid grid-cols-6 gap-3">
                                    ${AppState.karts.map(kart => `
                                        <button onclick="selectKartForInfo(${kart.number})" 
                                                class="kart-btn aspect-square rounded-xl font-black text-2xl transition-all duration-300 shadow-lg
                                                ${kart.status === 'available' ? 'bg-gradient-to-br from-green-500 to-green-600 text-white' : ''}
                                                ${kart.status === 'in_use' ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white' : ''}
                                                ${kart.status === 'broken' ? 'bg-gradient-to-br from-red-500 to-red-600 text-white' : ''}">
                                            ${kart.number}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>

                            <!-- Problemas Ativos -->
                            <div class="glassmorphism rounded-2xl p-6">
                                <h2 class="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                    <div class="w-6 h-6 text-orange-400">${Icons.wrench}</div>
                                    Problemas Ativos
                                </h2>
                                
                                ${activeBreakdowns.length === 0 ? `
                                    <div class="text-center py-8 text-blue-200">
                                        <div class="w-12 h-12 mx-auto mb-3 text-green-400">${Icons.checkCircle}</div>
                                        <p class="font-semibold">Nenhum problema ativo!</p>
                                    </div>
                                ` : `
                                    <div class="space-y-3">
                                        ${activeBreakdowns.map(breakdown => `
                                            <div class="bg-red-500/20 border border-red-400/30 rounded-xl p-4">
                                                <div class="flex justify-between items-start mb-2 gap-4">
                                                    <div class="flex-1">
                                                        <span class="text-white font-bold text-lg">Kart #${breakdown.kartNumber}</span>
                                                        <p class="text-red-200 text-sm mt-1">${breakdown.issue}</p>
                                                    </div>
                                                    <button onclick="handleRepair(${breakdown.id})" class="btn-primary bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-bold transition-all duration-300 whitespace-nowrap">
                                                        Reparado
                                                    </button>
                                                </div>
                                                <p class="text-white/70 text-sm">${breakdown.description}</p>
                                                <p class="text-red-300 text-xs mt-2">
                                                    Reportado em: ${formatDateTime(breakdown.reportedAt)}
                                                </p>
                                            </div>
                                        `).join('')}
                                    </div>
                                `}
                            </div>
                        </div>

                        <!-- Painel Lateral -->
                        <div class="space-y-6">
                            <!-- Detalhes do Kart Selecionado -->
                            ${AppState.selectedKart ? `
                                <div class="glassmorphism rounded-2xl p-6">
                                    <div class="flex justify-between items-start mb-4">
                                        <h3 class="text-2xl font-bold text-white">Kart #${AppState.selectedKart.number}</h3>
                                        <button onclick="clearSelectedKart()" class="text-white/50 hover:text-white transition-colors">
                                            <div class="w-5 h-5">${Icons.x}</div>
                                        </button>
                                    </div>
                                    
                                    <div class="space-y-3">
                                        <div class="bg-white/10 rounded-xl p-3">
                                            <p class="text-blue-200 text-sm mb-1">Status</p>
                                            <p class="font-bold text-lg ${
                                                AppState.selectedKart.status === 'available' ? 'text-green-400' :
                                                AppState.selectedKart.status === 'in_use' ? 'text-blue-400' :
                                                'text-red-400'
                                            }">
                                                ${AppState.selectedKart.status === 'available' ? 'Disponível' :
                                                  AppState.selectedKart.status === 'in_use' ? 'Em Uso' : 'Com Problema'}
                                            </p>
                                        </div>

                                        <div class="bg-white/10 rounded-xl p-3">
                                            <p class="text-blue-200 text-sm mb-1">Total de Corridas</p>
                                            <p class="text-white font-bold text-2xl">${AppState.selectedKart.totalRides}</p>
                                        </div>

                                        <div class="bg-white/10 rounded-xl p-3">
                                            <p class="text-blue-200 text-sm mb-1">Horas de Uso</p>
                                            <p class="text-white font-bold text-2xl">${AppState.selectedKart.totalHours}h</p>
                                        </div>
                                    </div>
                                </div>
                            ` : ''}

                            <!-- Histórico de Reparos -->
                            <div class="glassmorphism rounded-2xl p-6">
                                <h3 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <div class="w-5 h-5 text-green-400">${Icons.clock}</div>
                                    Reparos Recentes
                                </h3>
                                <div class="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                                    ${repairedBreakdowns.slice(-10).reverse().map(breakdown => `
                                        <div class="bg-green-500/10 border border-green-400/20 rounded-xl p-3">
                                            <div class="flex justify-between items-start mb-1">
                                                <span class="text-white font-bold">Kart #${breakdown.kartNumber}</span>
                                                <div class="w-4 h-4 text-green-400">${Icons.checkCircle}</div>
                                            </div>
                                            <p class="text-green-200 text-sm">${breakdown.issue}</p>
                                            <p class="text-white/50 text-xs mt-1">
                                                Reparado: ${breakdown.returnDate}
                                            </p>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Modal de Reportar Quebra -->
                    ${AppState.showBreakdownForm ? `
                        <div class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-6" onclick="closeBreakdownModal(event)">
                            <div class="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-lg w-full border border-white/20" onclick="event.stopPropagation()">
                                <div class="flex justify-between items-center mb-6">
                                    <h3 class="text-2xl font-bold text-white">Reportar Problema</h3>
                                    <button onclick="closeBreakdownModal()" class="text-white/50 hover:text-white transition-colors">
                                        <div class="w-6 h-6">${Icons.x}</div>
                                    </button>
                                </div>

                                <form onsubmit="handleBreakdownSubmit(event)" class="space-y-4">
                                    <div>
                                        <label class="block text-white font-semibold mb-2">Número do Kart</label>
                                        <select id="breakdownKartNumber" class="w-full bg-white/20 border-2 border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-400" required>
                                            <option value="">Selecione o kart</option>
                                            ${AppState.karts.filter(k => k.status !== 'broken').map(k => `
                                                <option value="${k.number}" class="bg-slate-800">Kart #${k.number}</option>
                                            `).join('')}
                                        </select>
                                    </div>

                                    <div>
                                        <label class="block text-white font-semibold mb-2">Tipo de Problema</label>
                                        <select id="breakdownIssue" class="w-full bg-white/20 border-2 border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-400" required>
                                            <option value="">Selecione</option>
                                            <option value="Motor" class="bg-slate-800">Motor</option>
                                            <option value="Freios" class="bg-slate-800">Freios</option>
                                            <option value="Direção" class="bg-slate-800">Direção</option>
                                            <option value="Chassi" class="bg-slate-800">Chassi</option>
                                            <option value="Pneus" class="bg-slate-800">Pneus</option>
                                            <option value="Elétrica" class="bg-slate-800">Elétrica</option>
                                            <option value="Outros" class="bg-slate-800">Outros</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label class="block text-white font-semibold mb-2">Descrição do Problema</label>
                                        <textarea id="breakdownDescription" class="w-full bg-white/20 border-2 border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-orange-400 h-24 resize-none" placeholder="Descreva o problema..." required></textarea>
                                    </div>

                                    <button type="submit" class="btn-primary w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-xl font-bold transition-all duration-300">
                                        Reportar Problema
                                    </button>
                                </form>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        function MasterDashboard() {
            const today = formatDate(new Date());
            const todayRegistrations = AppState.registrations.filter(r => r.date === today);
            const activeBreakdowns = AppState.breakdowns.filter(b => b.status === 'broken');
            const completedBatteries = AppState.batteries.filter(b => b.status === 'finished');
            const totalRevenue = todayRegistrations.length * 50;

            return `
                <div class="min-h-screen gradient-bg p-6">
                    <!-- Header -->
                    <div class="mb-8 flex justify-between items-start flex-wrap gap-4">
                        <div>
                            <h1 class="text-5xl font-black text-white mb-2 tracking-tight">MASTER</h1>
                            <p class="text-blue-200 text-lg">Painel de Controle Geral</p>
                        </div>
                        <div class="flex gap-3">
                            <div class="glassmorphism px-4 py-2 rounded-xl flex items-center gap-2">
                                <div class="relative w-2 h-2 rounded-full ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}">
                                    <div class="absolute inset-0 rounded-full status-pulse ${AppState.isOnline ? 'bg-green-400' : 'bg-red-400'}"></div>
                                </div>
                                <span class="text-white text-sm">${AppState.isOnline ? 'Online' : 'Offline'}</span>
                            </div>
                            <button onclick="handleLogout()" class="btn-primary bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all duration-300">
                                <div class="w-5 h-5">${Icons.logOut}</div>
                                Sair
                            </button>
                        </div>
                    </div>

                    <!-- Tabs -->
                    <div class="mb-6 flex gap-3 overflow-x-auto pb-2">
                        ${['overview', 'karts', 'clientes', 'financeiro'].map(tab => `
                            <button onclick="setActiveTab('${tab}')" class="btn-primary px-6 py-3 rounded-xl font-bold transition-all duration-300 whitespace-nowrap
                                ${AppState.activeTab === tab
                                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white scale-105'
                                    : 'bg-white/10 text-white hover:bg-white/20'
                                }">
                                ${tab === 'overview' ? 'Visão Geral' :
                                  tab === 'karts' ? 'Karts' :
                                  tab === 'clientes' ? 'Clientes' : 'Financeiro'}
                            </button>
                        `).join('')}
                    </div>

                    ${AppState.activeTab === 'overview' ? `
                        <div class="space-y-6">
                            <!-- KPIs -->
                            <div class="grid md:grid-cols-4 gap-4">
                                <div class="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-md rounded-xl p-6 border border-blue-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-blue-400">${Icons.users}</div>
                                        <span class="text-blue-200 font-semibold">Pilotos Hoje</span>
                                    </div>
                                    <p class="text-5xl font-black text-white">${todayRegistrations.length}</p>
                                </div>

                                <div class="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-md rounded-xl p-6 border border-green-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-green-400">${Icons.checkCircle}</div>
                                        <span class="text-green-200 font-semibold">Karts Disponíveis</span>
                                    </div>
                                    <p class="text-5xl font-black text-white">${AppState.karts.filter(k => k.status === 'available').length}</p>
                                </div>

                                <div class="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur-md rounded-xl p-6 border border-red-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-red-400">${Icons.alertCircle}</div>
                                        <span class="text-red-200 font-semibold">Problemas Ativos</span>
                                    </div>
                                    <p class="text-5xl font-black text-white">${activeBreakdowns.length}</p>
                                </div>

                                <div class="bg-gradient-to-br from-orange-500/20 to-orange-600/20 backdrop-blur-md rounded-xl p-6 border border-orange-400/30">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-6 h-6 text-orange-400">${Icons.activity}</div>
                                        <span class="text-orange-200 font-semibold">Baterias Hoje</span>
                                    </div>
                                    <p class="text-5xl font-black text-white">${AppState.batteries.filter(b => b.date === today).length}</p>
                                </div>
                            </div>

                            <!-- Gráficos e Relatórios -->
                            <div class="grid lg:grid-cols-2 gap-6">
                                <!-- Desempenho por Kart -->
                                <div class="glassmorphism rounded-2xl p-6">
                                    <h3 class="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                        <div class="w-6 h-6 text-orange-400">${Icons.trendingUp}</div>
                                        Desempenho por Kart
                                    </h3>
                                    <div class="space-y-2">
                                        ${AppState.karts.slice().sort((a, b) => b.totalRides - a.totalRides).slice(0, 10).map(kart => {
                                            const maxRides = Math.max(...AppState.karts.map(k => k.totalRides)) || 1;
                                            const percentage = (kart.totalRides / maxRides) * 100;
                                            return `
                                                <div class="bg-white/10 rounded-xl p-3">
                                                    <div class="flex justify-between items-center mb-2">
                                                        <span class="text-white font-bold">Kart #${kart.number}</span>
                                                        <span class="text-orange-400 font-bold">${kart.totalRides} corridas</span>
                                                    </div>
                                                    <div class="bg-white/20 rounded-full h-2 overflow-hidden">
                                                        <div class="bg-gradient-to-r from-orange-500 to-orange-600 h-full transition-all duration-500" style="width: ${percentage}%"></div>
                                                    </div>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>

                                <!-- Problemas Recentes -->
                                <div class="glassmorphism rounded-2xl p-6">
                                    <h3 class="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                        <div class="w-6 h-6 text-red-400">${Icons.wrench}</div>
                                        Problemas Ativos
                                    </h3>
                                    <div class="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                                        ${activeBreakdowns.length === 0 ? `
                                            <div class="text-center py-8 text-blue-200">
                                                <div class="w-12 h-12 mx-auto mb-3 text-green-400">${Icons.checkCircle}</div>
                                                <p>Nenhum problema ativo!</p>
                                            </div>
                                        ` : activeBreakdowns.map(breakdown => `
                                            <div class="bg-red-500/20 border border-red-400/30 rounded-xl p-3">
                                                <div class="flex justify-between items-start">
                                                    <div>
                                                        <span class="text-white font-bold">Kart #${breakdown.kartNumber}</span>
                                                        <p class="text-red-200 text-sm mt-1">${breakdown.issue}</p>
                                                        <p class="text-white/70 text-xs mt-1">${breakdown.description}</p>
                                                    </div>
                                                    <span class="text-red-300 text-xs whitespace-nowrap ml-2">
                                                        ${formatDate(breakdown.reportedAt)}
                                                    </span>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>

                            <!-- Botões de Exportação -->
                            <div class="glassmorphism rounded-2xl p-6">
                                <h3 class="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                    <div class="w-6 h-6 text-blue-400">${Icons.download}</div>
                                    Exportar Relatórios
                                </h3>
                                <div class="grid md:grid-cols-3 gap-4">
                                    <button onclick="exportReport('registrations')" class="btn-primary bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 rounded-xl font-bold transition-all duration-300">
                                        Cadastros de Clientes
                                    </button>
                                    <button onclick="exportReport('breakdowns')" class="btn-primary bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-4 rounded-xl font-bold transition-all duration-300">
                                        Relatório de Quebras
                                    </button>
                                    <button onclick="exportReport('karts')" class="btn-primary bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-xl font-bold transition-all duration-300">
                                        Status dos Karts
                                    </button>
                                </div>
                            </div>
                        </div>
                    ` : ''}

                    ${AppState.activeTab === 'karts' ? `
                        <div class="glassmorphism rounded-2xl p-6">
                            <h3 class="text-2xl font-bold text-white mb-6">Análise Completa da Frota</h3>
                            <div class="grid md:grid-cols-4 gap-4">
                                ${AppState.karts.map(kart => `
                                    <div class="rounded-xl p-4 border-2 ${
                                        kart.status === 'available' ? 'bg-green-500/20 border-green-400/30' :
                                        kart.status === 'in_use' ? 'bg-blue-500/20 border-blue-400/30' :
                                        'bg-red-500/20 border-red-400/30'
                                    }">
                                        <div class="text-center mb-3">
                                            <span class="text-4xl font-black text-white">#${kart.number}</span>
                                        </div>
                                        <div class="space-y-2 text-sm">
                                            <div class="flex justify-between">
                                                <span class="text-white/70">Status:</span>
                                                <span class="font-bold ${
                                                    kart.status === 'available' ? 'text-green-400' :
                                                    kart.status === 'in_use' ? 'text-blue-400' :
                                                    'text-red-400'
                                                }">
                                                    ${kart.status === 'available' ? 'Livre' :
                                                      kart.status === 'in_use' ? 'Em Uso' : 'Quebrado'}
                                                </span>
                                            </div>
                                            <div class="flex justify-between">
                                                <span class="text-white/70">Corridas:</span>
                                                <span class="text-white font-bold">${kart.totalRides}</span>
                                            </div>
                                            <div class="flex justify-between">
                                                <span class="text-white/70">Horas:</span>
                                                <span class="text-white font-bold">${kart.totalHours}h</span>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}

                    ${AppState.activeTab === 'clientes' ? `
                        <div class="glassmorphism rounded-2xl p-6">
                            <h3 class="text-2xl font-bold text-white mb-6">Base de Clientes</h3>
                            <div class="overflow-x-auto">
                                <table class="w-full">
                                    <thead>
                                        <tr class="border-b border-white/20">
                                            <th class="text-left text-white font-bold py-3 px-4">Nome</th>
                                            <th class="text-left text-white font-bold py-3 px-4">Telefone</th>
                                            <th class="text-left text-white font-bold py-3 px-4">Kart</th>
                                            <th class="text-left text-white font-bold py-3 px-4">Data</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${AppState.registrations.slice().reverse().slice(0, 50).map(reg => `
                                            <tr class="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                <td class="py-3 px-4 text-white">${reg.firstName} ${reg.lastName}</td>
                                                <td class="py-3 px-4 text-blue-200">${reg.phone}</td>
                                                <td class="py-3 px-4">
                                                    <span class="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                                        #${reg.kartNumber}
                                                    </span>
                                                </td>
                                                <td class="py-3 px-4 text-white/70">${reg.date}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ` : ''}

                    ${AppState.activeTab === 'financeiro' ? `
                        <div class="space-y-6">
                            <div class="grid md:grid-cols-3 gap-4">
                                <div class="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-md rounded-xl p-6 border border-green-400/30">
                                    <h4 class="text-green-200 font-semibold mb-2">Receita Hoje</h4>
                                    <p class="text-5xl font-black text-white">R$ ${totalRevenue.toFixed(2)}</p>
                                </div>

                                <div class="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-md rounded-xl p-6 border border-blue-400/30">
                                    <h4 class="text-blue-200 font-semibold mb-2">Ticket Médio</h4>
                                    <p class="text-5xl font-black text-white">R$ 50,00</p>
                                </div>

                                <div class="bg-gradient-to-br from-orange-500/20 to-orange-600/20 backdrop-blur-md rounded-xl p-6 border border-orange-400/30">
                                    <h4 class="text-orange-200 font-semibold mb-2">Total de Corridas</h4>
                                    <p class="text-5xl font-black text-white">${AppState.registrations.length}</p>
                                </div>
                            </div>

                            <div class="glassmorphism rounded-2xl p-6">
                                <h3 class="text-2xl font-bold text-white mb-4">Histórico Financeiro</h3>
                                <div class="space-y-3">
                                    ${AppState.batteries.filter(b => b.status === 'finished').slice().reverse().slice(0, 10).map(battery => {
                                        const batteryRegs = AppState.registrations.filter(r => r.batteryId === battery.id);
                                        const revenue = batteryRegs.length * 50;
                                        
                                        return `
                                            <div class="bg-white/10 rounded-xl p-4">
                                                <div class="flex justify-between items-center">
                                                    <div>
                                                        <span class="text-white font-bold">${battery.date}</span>
                                                        <p class="text-blue-200 text-sm">
                                                            ${battery.startTime} - ${battery.endTime || 'Em andamento'}
                                                        </p>
                                                    </div>
                                                    <div class="text-right">
                                                        <p class="text-white font-bold text-xl">R$ ${revenue.toFixed(2)}</p>
                                                        <p class="text-white/70 text-sm">${batteryRegs.length} corridas</p>
                                                    </div>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        // ==================== HANDLERS ====================
        function handleLogin(userType) {
            AppState.currentUser = userType;
            AppState.currentView = userType;
            render();
        }

        function handleLogout() {
            AppState.currentUser = null;
            AppState.currentView = 'login';
            AppState.formData = { firstName: '', lastName: '', phone: '', kartNumber: null };
            AppState.selectedKart = null;
            render();
        }

        function selectKart(number) {
            AppState.formData.kartNumber = number;
            render();
        }

        function selectKartForInfo(number) {
            AppState.selectedKart = AppState.karts.find(k => k.number === number);
            render();
        }

        function clearSelectedKart() {
            AppState.selectedKart = null;
            render();
        }

        function handleRegistrationSubmit(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const phone = document.getElementById('phone').value;
            
            if (!firstName || !lastName || !phone || !AppState.formData.kartNumber) {
                alert('Por favor, preencha todos os campos!');
                return;
            }

            const today = formatDate(new Date());
            let currentBattery = AppState.batteries.find(b => b.date === today && b.status === 'active');

            const newRegistration = {
                id: Date.now(),
                firstName,
                lastName,
                phone,
                kartNumber: AppState.formData.kartNumber,
                timestamp: new Date().toISOString(),
                batteryId: currentBattery?.id,
                date: today
            };

            AppState.registrations.push(newRegistration);
            
            // Atualizar status do kart
            AppState.karts = AppState.karts.map(k => 
                k.number === AppState.formData.kartNumber 
                    ? { ...k, status: 'in_use', totalRides: k.totalRides + 1 }
                    : k
            );

            // Atualizar bateria atual
            if (currentBattery) {
                AppState.batteries = AppState.batteries.map(b =>
                    b.id === currentBattery.id
                        ? { ...b, registrations: [...b.registrations, newRegistration.id] }
                        : b
                );
            }

            saveToLocalStorage();

            // Mostrar mensagem de sucesso
            AppState.showSuccessMessage = true;
            setTimeout(() => {
                AppState.showSuccessMessage = false;
                render();
            }, 2000);

            // Resetar formulário
            AppState.formData = { firstName: '', lastName: '', phone: '', kartNumber: null };
            render();
        }

        function finishBattery() {
            const today = formatDate(new Date());
            const currentBattery = AppState.batteries.find(b => b.date === today && b.status === 'active');
            
            if (currentBattery) {
                AppState.batteries = AppState.batteries.map(b =>
                    b.id === currentBattery.id
                        ? { ...b, status: 'finished', endTime: formatTime(new Date()) }
                        : b
                );
                
                // Liberar todos os karts
                AppState.karts = AppState.karts.map(k => ({ ...k, status: 'available' }));
                
                // Criar nova bateria
                const newBattery = {
                    id: Date.now(),
                    date: today,
                    startTime: formatTime(new Date()),
                    status: 'active',
                    registrations: []
                };
                AppState.batteries.push(newBattery);
                
                saveToLocalStorage();
                render();
            }
        }

        function showBreakdownModal() {
            AppState.showBreakdownForm = true;
            render();
        }

        function closeBreakdownModal(event) {
            if (event && event.target !== event.currentTarget) return;
            AppState.showBreakdownForm = false;
            AppState.breakdownForm = {
                kartNumber: '',
                issue: '',
                description: '',
                breakdownDate: new Date().toISOString().split('T')[0]
            };
            render();
        }

        function handleBreakdownSubmit(e) {
            e.preventDefault();
            
            const kartNumber = document.getElementById('breakdownKartNumber').value;
            const issue = document.getElementById('breakdownIssue').value;
            const description = document.getElementById('breakdownDescription').value;
            
            const newBreakdown = {
                id: Date.now(),
                kartNumber,
                issue,
                description,
                breakdownDate: new Date().toISOString().split('T')[0],
                status: 'broken',
                reportedAt: new Date().toISOString()
            };

            AppState.breakdowns.push(newBreakdown);
            
            // Atualizar status do kart
            AppState.karts = AppState.karts.map(k =>
                k.number === parseInt(kartNumber)
                    ? { ...k, status: 'broken' }
                    : k
            );

            saveToLocalStorage();
            closeBreakdownModal();
        }

        function handleRepair(breakdownId) {
            const breakdown = AppState.breakdowns.find(b => b.id === breakdownId);
            
            AppState.breakdowns = AppState.breakdowns.map(b =>
                b.id === breakdownId
                    ? { ...b, status: 'repaired', repairedAt: new Date().toISOString(), returnDate: formatDate(new Date()) }
                    : b
            );

            // Atualizar status do kart
            AppState.karts = AppState.karts.map(k =>
                k.number === parseInt(breakdown.kartNumber)
                    ? { ...k, status: 'available' }
                    : k
            );

            saveToLocalStorage();
            render();
        }

        function setActiveTab(tab) {
            AppState.activeTab = tab;
            render();
        }

        // ==================== RENDER ====================
        function render() {
            const app = document.getElementById('app');
            
            if (AppState.currentView === 'login') {
                app.innerHTML = LoginScreen();
            } else if (AppState.currentView === 'recepcao') {
                app.innerHTML = ReceptionDashboard();
            } else if (AppState.currentView === 'oficina') {
                app.innerHTML = WorkshopDashboard();
            } else if (AppState.currentView === 'master') {
                app.innerHTML = MasterDashboard();
            }
        }

        // ==================== INICIALIZAÇÃO ====================
        window.addEventListener('online', () => {
            AppState.isOnline = true;
            render();
        });

        window.addEventListener('offline', () => {
            AppState.isOnline = false;
            render();
        });

        // Carregar dados e renderizar
        loadFromLocalStorage();
        render();
