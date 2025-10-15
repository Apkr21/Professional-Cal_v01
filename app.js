// Professional Football Trading Platform - Main Application
class TradingPlatform {
    constructor() {
        this.currentTab = 'calculator';
        this.calculator = null;
        this.dixonStrat = null;
        this.initializeApp();
    }

    initializeApp() {
        console.log('Professional Football Trading Platform initialized');
        this.setupNavigation();
        this.loadCalculator();
        this.loadDixonStrat();
    }

    setupNavigation() {
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                this.switchTab(tabName);
            });
        });
    }

    switchTab(tabName) {
        // Update active tab
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Show/hide content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-content`).classList.add('active');

        this.currentTab = tabName;

        // Initialize specific tab content if needed
        if (tabName === 'calculator' && !this.calculator) {
            this.loadCalculator();
        } else if (tabName === 'pre-match' && !this.dixonStrat) {
            this.loadDixonStrat();
        }
    }

    loadCalculator() {
        const calculatorContainer = document.getElementById('calculator-placeholder');
        if (calculatorContainer) {
            calculatorContainer.innerHTML = this.getCalculatorHTML();
            this.initializeCalculator();
        }
    }

    getCalculatorHTML() {
        return `
            <div class="gradient-card rounded-lg p-6">
                <h2 class="text-2xl font-bold text-center mb-6 text-cyan-400">
                    <i class="fas fa-calculator mr-2"></i>
                    Professional Back/Lay Calculator
                </h2>
                
                <!-- Primary Tabs -->
                <div class="flex justify-center mb-6">
                    <button class="btn-primary px-6 py-2 rounded-l-lg calc-primary-tab active" data-tab="same-exchange">Same Exchange</button>
                    <button class="btn-secondary px-6 py-2 rounded-r-lg calc-primary-tab" data-tab="cross-exchange">Cross Exchange</button>
                </div>

                <!-- Secondary Tabs -->
                <div class="flex justify-center mb-6" id="secondaryTabs">
                    <button class="btn-secondary px-4 py-2 rounded-l-lg calc-secondary-tab active" data-tab="manual-mode">Manual Mode</button>
                    <button class="btn-secondary px-4 py-2 rounded-r-lg calc-secondary-tab" data-tab="auto-greenup-mode">Auto Green-Up Mode</button>
                </div>

                <!-- Mode Description -->
                <div class="text-center mb-6">
                    <p class="text-gray-400" id="modeDescription">
                        Traditional arbitrage calculator - Enter all values manually
                    </p>
                </div>

                <!-- Manual Mode Section -->
                <div class="mode-section" id="manualModeSection">
                    <!-- Manual Mode Input Section -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <!-- Back Bet -->
                        <div class="glass-effect rounded-lg p-4">
                            <h3 class="text-lg font-semibold text-lime-400 mb-4">
                                <i class="fas fa-arrow-up mr-2"></i>Back Bet
                            </h3>
                            <div class="space-y-3">
                                <div>
                                    <label class="block text-sm text-gray-300 mb-1">Back Odds</label>
                                    <input type="number" id="backOdds" class="w-full px-3 py-2 rounded" placeholder="2.50" step="0.01" min="1.01">
                                </div>
                                <div>
                                    <label class="block text-sm text-gray-300 mb-1">Back Stake (€)</label>
                                    <input type="number" id="backStake" class="w-full px-3 py-2 rounded" placeholder="100" step="0.01" min="0.01">
                                </div>
                                <div>
                                    <label class="block text-sm text-gray-300 mb-1">Commission (%)</label>
                                    <input type="number" id="backCommission" class="w-full px-3 py-2 rounded" value="5" step="0.1" min="0" max="20">
                                </div>
                            </div>
                        </div>

                        <!-- Lay Bet -->
                        <div class="glass-effect rounded-lg p-4">
                            <h3 class="text-lg font-semibold text-red-400 mb-4">
                                <i class="fas fa-arrow-down mr-2"></i>Lay Bet
                            </h3>
                            <div class="space-y-3">
                                <div>
                                    <label class="block text-sm text-gray-300 mb-1">Lay Odds</label>
                                    <input type="number" id="layOdds" class="w-full px-3 py-2 rounded" placeholder="3.00" step="0.01" min="1.01">
                                </div>
                                <div>
                                    <label class="block text-sm text-gray-300 mb-1">Lay Stake (€)</label>
                                    <input type="number" id="layStake" class="w-full px-3 py-2 rounded" placeholder="83.33" step="0.01" min="0.01">
                                </div>
                                <div>
                                    <label class="block text-sm text-gray-300 mb-1">Commission (%)</label>
                                    <input type="number" id="layCommission" class="w-full px-3 py-2 rounded" value="5" step="0.1" min="0" max="20">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Results Table -->
                    <div class="gradient-card rounded-lg p-6 mb-6">
                        <h3 class="text-lg font-semibold text-cyan-400 mb-4">Results</h3>
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm">
                                <thead>
                                    <tr class="border-b border-gray-600">
                                        <th class="text-left py-2 text-gray-300"></th>
                                        <th class="text-center py-2 text-lime-400">Selection Wins</th>
                                        <th class="text-center py-2 text-cyan-400">Total</th>
                                        <th class="text-center py-2 text-red-400">Selection Loses</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td class="py-2 font-semibold text-lime-400">Back Bet</td>
                                        <td class="text-center py-2" id="manualBackWins">€0.00</td>
                                        <td class="text-center py-2" id="manualBackTotal">€0.00</td>
                                        <td class="text-center py-2" id="manualBackLoses">€0.00</td>
                                    </tr>
                                    <tr>
                                        <td class="py-2 font-semibold text-red-400">Lay Bet</td>
                                        <td class="text-center py-2" id="manualLayWins">€0.00</td>
                                        <td class="text-center py-2" id="manualLayTotal">€0.00</td>
                                        <td class="text-center py-2" id="manualLayLoses">€0.00</td>
                                    </tr>
                                    <tr class="border-t border-gray-600">
                                        <td class="py-2 font-semibold text-cyan-400">Market P&L</td>
                                        <td class="text-center py-2 font-bold" id="manualMarketWins">€0.00</td>
                                        <td class="text-center py-2 font-bold" id="manualMarketTotal">€0.00</td>
                                        <td class="text-center py-2 font-bold" id="manualMarketLoses">€0.00</td>
                                    </tr>
                                    <tr>
                                        <td class="py-2 font-semibold text-gold-400">Net Profit</td>
                                        <td class="text-center py-2 font-bold" id="manualNetWins">€0.00</td>
                                        <td class="text-center py-2 font-bold" id="manualNetTotal">€0.00</td>
                                        <td class="text-center py-2 font-bold" id="manualNetLoses">€0.00</td>
                                    </tr>
                                    <tr class="border-t-2 border-cyan-500">
                                        <td class="py-2 font-bold text-cyan-400">Yield %</td>
                                        <td class="text-center py-2 font-bold" id="manualYieldWins">0.0%</td>
                                        <td class="text-center py-2 font-bold" id="manualYieldTotal">0.0%</td>
                                        <td class="text-center py-2 font-bold" id="manualYieldLoses">0.0%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Market Profit Analysis -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="glass-effect rounded-lg p-4">
                            <h4 class="text-sm font-semibold text-cyan-400 mb-2">Market Analysis</h4>
                            <p class="text-xs text-gray-400" id="marketAnalysis">Enter values to see analysis</p>
                        </div>
                        <div class="glass-effect rounded-lg p-4">
                            <h4 class="text-sm font-semibold text-lime-400 mb-2">Trading Opportunity</h4>
                            <p class="text-xs text-gray-400" id="tradingOpportunity">Enter values to see opportunities</p>
                        </div>
                    </div>
                </div>

                <!-- Auto Green-Up Mode Section -->
                <div class="mode-section hidden" id="autoGreenupModeSection">
                    <div class="flex justify-center mb-6">
                        <button class="btn-primary px-6 py-2 rounded-l-lg mode-btn active" data-mode="lay-first">LAY FIRST</button>
                        <button class="btn-secondary px-6 py-2 rounded-r-lg mode-btn" data-mode="back-first">BACK FIRST</button>
                    </div>
                    
                    <p class="text-center text-gray-400 mb-6" id="autoModeDescription">
                        You laid first, now calculate required back stake for guaranteed profit
                    </p>

                    <!-- Auto Mode Content will be inserted here -->
                    <div id="autoModeContent">
                        <!-- Lay First Mode -->
                        <div class="auto-mode-content" id="layFirstContent">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div class="glass-effect rounded-lg p-4">
                                    <h3 class="text-lg font-semibold text-red-400 mb-4">Original Lay Bet</h3>
                                    <div class="space-y-3">
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Lay Odds</label>
                                            <input type="number" id="originalLayOdds" class="w-full px-3 py-2 rounded" placeholder="3.50" step="0.01" min="1.01">
                                        </div>
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Lay Stake (€)</label>
                                            <input type="number" id="originalLayStake" class="w-full px-3 py-2 rounded" placeholder="100" step="0.01" min="0.01">
                                        </div>
                                    </div>
                                </div>
                                <div class="glass-effect rounded-lg p-4">
                                    <h3 class="text-lg font-semibold text-lime-400 mb-4">Current Back Odds</h3>
                                    <div class="space-y-3">
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Current Back Odds</label>
                                            <input type="number" id="currentBackOdds" class="w-full px-3 py-2 rounded" placeholder="4.00" step="0.01" min="1.01">
                                        </div>
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Commission (%)</label>
                                            <input type="number" id="autoLayCommission" class="w-full px-3 py-2 rounded" value="5" step="0.1" min="0" max="20">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Back First Mode -->
                        <div class="auto-mode-content hidden" id="backFirstContent">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div class="glass-effect rounded-lg p-4">
                                    <h3 class="text-lg font-semibold text-lime-400 mb-4">Original Back Bet</h3>
                                    <div class="space-y-3">
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Back Odds</label>
                                            <input type="number" id="originalBackOdds" class="w-full px-3 py-2 rounded" placeholder="2.50" step="0.01" min="1.01">
                                        </div>
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Back Stake (€)</label>
                                            <input type="number" id="originalBackStake" class="w-full px-3 py-2 rounded" placeholder="100" step="0.01" min="0.01">
                                        </div>
                                    </div>
                                </div>
                                <div class="glass-effect rounded-lg p-4">
                                    <h3 class="text-lg font-semibold text-red-400 mb-4">Current Lay Odds</h3>
                                    <div class="space-y-3">
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Current Lay Odds</label>
                                            <input type="number" id="currentLayOdds" class="w-full px-3 py-2 rounded" placeholder="3.00" step="0.01" min="1.01">
                                        </div>
                                        <div>
                                            <label class="block text-sm text-gray-300 mb-1">Commission (%)</label>
                                            <input type="number" id="autoBackCommission" class="w-full px-3 py-2 rounded" value="5" step="0.1" min="0" max="20">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Auto Results Table -->
                    <div class="gradient-card rounded-lg p-6">
                        <h3 class="text-lg font-semibold text-cyan-400 mb-4">Green-Up Results</h3>
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm">
                                <thead>
                                    <tr class="border-b border-gray-600">
                                        <th class="text-left py-2 text-gray-300"></th>
                                        <th class="text-center py-2 text-lime-400">Selection Wins</th>
                                        <th class="text-center py-2 text-cyan-400">Total</th>
                                        <th class="text-center py-2 text-red-400">Selection Loses</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td class="py-2 font-semibold">Required Stake</td>
                                        <td class="text-center py-2 font-bold text-cyan-400" id="requiredStake">€0.00</td>
                                        <td class="text-center py-2" id="autoTotalStake">€0.00</td>
                                        <td class="text-center py-2"></td>
                                    </tr>
                                    <tr>
                                        <td class="py-2 font-semibold text-gold-400">Net Profit</td>
                                        <td class="text-center py-2 font-bold" id="autoNetWins">€0.00</td>
                                        <td class="text-center py-2 font-bold" id="autoNetTotal">€0.00</td>
                                        <td class="text-center py-2 font-bold" id="autoNetLoses">€0.00</td>
                                    </tr>
                                    <tr class="border-t-2 border-cyan-500">
                                        <td class="py-2 font-bold text-cyan-400">Yield %</td>
                                        <td class="text-center py-2 font-bold" id="autoYieldWins">0.0%</td>
                                        <td class="text-center py-2 font-bold" id="autoYieldTotal">0.0%</td>
                                        <td class="text-center py-2 font-bold" id="autoYieldLoses">0.0%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Reset Buttons -->
                <div class="flex justify-center space-x-4 mt-6">
                    <button class="btn-secondary px-6 py-2 rounded" id="manualResetBtn">
                        <i class="fas fa-undo mr-2"></i>Reset Manual
                    </button>
                    <button class="btn-secondary px-6 py-2 rounded" id="autoResetBtn">
                        <i class="fas fa-undo mr-2"></i>Reset Auto
                    </button>
                </div>
            </div>
        `;
    }

    initializeCalculator() {
        // Initialize the professional calculator with corrected yield calculations
        let currentPrimaryTab = 'same-exchange';
        let currentSecondaryTab = 'manual-mode';
        let currentAutoMode = 'lay-first';

        // Primary tab switching
        document.querySelectorAll('.calc-primary-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                switchPrimaryTab(tabName);
            });
        });

        // Secondary tab switching  
        document.querySelectorAll('.calc-secondary-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                switchSecondaryTab(tabName);
            });
        });

        // Auto mode switching
        document.querySelectorAll('.mode-btn').forEach(button => {
            button.addEventListener('click', function() {
                const mode = this.getAttribute('data-mode');
                switchAutoMode(mode);
            });
        });

        // Input event listeners
        const inputs = [
            'backOdds', 'backStake', 'backCommission', 'layOdds', 'layStake', 'layCommission',
            'originalLayOdds', 'originalLayStake', 'currentBackOdds', 'autoLayCommission',
            'originalBackOdds', 'originalBackStake', 'currentLayOdds', 'autoBackCommission'
        ];
        
        inputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('input', debounce(() => {
                    if (currentSecondaryTab === 'manual-mode') {
                        calculateManualMode();
                    } else {
                        calculateAutoMode();
                    }
                }, 300));
            }
        });

        // Reset buttons
        document.getElementById('manualResetBtn').addEventListener('click', function() {
            document.querySelectorAll('#manualModeSection input').forEach(input => {
                if (input.id.includes('Commission')) {
                    input.value = '5';
                } else {
                    input.value = '';
                }
            });
            calculateManualMode();
        });

        document.getElementById('autoResetBtn').addEventListener('click', function() {
            document.querySelectorAll('#autoGreenupModeSection input').forEach(input => {
                if (input.id.includes('Commission')) {
                    input.value = '5';
                } else {
                    input.value = '';
                }
            });
            calculateAutoMode();
        });

        function switchPrimaryTab(tabName) {
            currentPrimaryTab = tabName;
            
            document.querySelectorAll('.calc-primary-tab').forEach(tab => {
                tab.classList.remove('active', 'btn-primary');
                tab.classList.add('btn-secondary');
            });
            document.querySelector(`[data-tab="${tabName}"]`).classList.add('active', 'btn-primary');
            document.querySelector(`[data-tab="${tabName}"]`).classList.remove('btn-secondary');
            
            if (currentSecondaryTab === 'manual-mode') {
                calculateManualMode();
            } else {
                calculateAutoMode();
            }
        }

        function switchSecondaryTab(tabName) {
            currentSecondaryTab = tabName;
            
            document.querySelectorAll('.calc-secondary-tab').forEach(tab => {
                tab.classList.remove('active', 'btn-primary');
                tab.classList.add('btn-secondary');
            });
            document.querySelector(`[data-tab="${tabName}"]`).classList.add('active', 'btn-primary');
            document.querySelector(`[data-tab="${tabName}"]`).classList.remove('btn-secondary');
            
            document.querySelectorAll('.mode-section').forEach(section => {
                section.classList.add('hidden');
            });
            
            if (tabName === 'manual-mode') {
                document.getElementById('manualModeSection').classList.remove('hidden');
                document.getElementById('modeDescription').textContent = 'Traditional arbitrage calculator - Enter all values manually';
                calculateManualMode();
            } else {
                document.getElementById('autoGreenupModeSection').classList.remove('hidden');
                document.getElementById('modeDescription').textContent = 'Calculate exact stakes for guaranteed profit';
                calculateAutoMode();
            }
        }

        function switchAutoMode(mode) {
            currentAutoMode = mode;
            
            document.querySelectorAll('.mode-btn').forEach(btn => {
                btn.classList.remove('active', 'btn-primary');
                btn.classList.add('btn-secondary');
            });
            document.querySelector(`[data-mode="${mode}"]`).classList.add('active', 'btn-primary');
            document.querySelector(`[data-mode="${mode}"]`).classList.remove('btn-secondary');
            
            document.querySelectorAll('.auto-mode-content').forEach(content => {
                content.classList.add('hidden');
            });
            
            if (mode === 'lay-first') {
                document.getElementById('layFirstContent').classList.remove('hidden');
                document.getElementById('autoModeDescription').textContent = 'You laid first, now calculate required back stake for guaranteed profit';
            } else {
                document.getElementById('backFirstContent').classList.remove('hidden');
                document.getElementById('autoModeDescription').textContent = 'You backed first, now calculate required lay stake for guaranteed profit';
            }
            
            calculateAutoMode();
        }

        function calculateManualMode() {
            const backOdds = parseFloat(document.getElementById('backOdds')?.value || 0);
            const backStake = parseFloat(document.getElementById('backStake')?.value || 0);
            const backCommission = parseFloat(document.getElementById('backCommission')?.value || 5) / 100;
            const layOdds = parseFloat(document.getElementById('layOdds')?.value || 0);
            const layStake = parseFloat(document.getElementById('layStake')?.value || 0);
            const layCommission = parseFloat(document.getElementById('layCommission')?.value || 5) / 100;
            
            const results = calculateManualModeResults(backOdds, backStake, backCommission, layOdds, layStake, layCommission, currentPrimaryTab);
            updateManualModeDisplay(results);
        }

        function calculateAutoMode() {
            if (currentAutoMode === 'lay-first') {
                const layOdds = parseFloat(document.getElementById('originalLayOdds')?.value || 0);
                const layStake = parseFloat(document.getElementById('originalLayStake')?.value || 0);
                const currentBackOdds = parseFloat(document.getElementById('currentBackOdds')?.value || 0);
                const commission = parseFloat(document.getElementById('autoLayCommission')?.value || 5) / 100;
                
                const results = calculateLayFirst(layOdds, layStake, currentBackOdds, commission);
                updateAutoModeDisplay(results, 'lay-first');
            } else {
                const backOdds = parseFloat(document.getElementById('originalBackOdds')?.value || 0);
                const backStake = parseFloat(document.getElementById('originalBackStake')?.value || 0);
                const currentLayOdds = parseFloat(document.getElementById('currentLayOdds')?.value || 0);
                const commission = parseFloat(document.getElementById('autoBackCommission')?.value || 5) / 100;
                
                const results = calculateBackFirst(backOdds, backStake, currentLayOdds, commission);
                updateAutoModeDisplay(results, 'back-first');
            }
        }

        // Initialize with default calculations
        calculateManualMode();
    }

    async loadDixonStrat() {
        const dixonContainer = document.getElementById('dixon-strat-container');
        if (dixonContainer) {
            try {
                // Load the Dixon Strat content
                const response = await fetch('dixon_strat_11.html');
                if (response.ok) {
                    let content = await response.text();
                    
                    // Extract the body content and inject it
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(content, 'text/html');
                    const bodyContent = doc.body.innerHTML;
                    
                    dixonContainer.innerHTML = bodyContent;
                    
                    // Extract and execute scripts
                    const scripts = doc.querySelectorAll('script');
                    scripts.forEach(script => {
                        if (script.textContent) {
                            try {
                                eval(script.textContent);
                            } catch (e) {
                                console.warn('Script execution warning:', e);
                            }
                        }
                    });
                    
                    this.dixonStrat = true;
                } else {
                    throw new Error('Failed to load Dixon Strat');
                }
            } catch (error) {
                console.error('Error loading Dixon Strat:', error);
                dixonContainer.innerHTML = `
                    <div class="gradient-card rounded-lg p-6 text-center">
                        <h2 class="text-xl font-bold text-red-400 mb-4">
                            <i class="fas fa-exclamation-triangle mr-2"></i>
                            Loading Error
                        </h2>
                        <p class="text-gray-400 mb-4">Unable to load the Dixon Strat model.</p>
                        <button class="btn-primary px-6 py-2 rounded" onclick="location.reload()">
                            <i class="fas fa-redo mr-2"></i>Retry
                        </button>
                    </div>
                `;
            }
        }
    }
}

// Calculator Functions (with corrected yield calculations)
function calculateManualModeResults(backOdds, backStake, backCommission, layOdds, layStake, layCommission, exchangeType) {
    // Back bet calculations
    const backWinProfit = backStake > 0 && backOdds > 1 ? backStake * (backOdds - 1) : 0;
    const backWinCommission = backWinProfit * backCommission;
    const backLoseProfit = -backStake;
    
    // Lay bet calculations  
    const layWinProfit = layStake > 0 ? layStake : 0;
    const layWinCommission = layWinProfit * layCommission;
    const layLoseProfit = layOdds > 1 && layStake > 0 ? -layStake * (layOdds - 1) : 0;
    
    // Market outcomes
    const winsProfit = (backWinProfit - backWinCommission) + layLoseProfit;
    const losesProfit = backLoseProfit + (layWinProfit - layWinCommission);
    
    // Net calculations (after commission)
    const netWinsProfit = winsProfit;
    const netLosesProfit = losesProfit;
    
    // Total stakes
    const totalStake = backStake + layStake;
    
    // CORRECTED: Guaranteed profit calculation for yield
    const guaranteedProfit = Math.min(netWinsProfit, netLosesProfit);
    const netTotalProfit = (netWinsProfit + netLosesProfit) / 2;
    
    // FIXED: Yield calculations based on guaranteed profit (ROI)
    const winsYield = totalStake > 0 ? (guaranteedProfit / totalStake) * 100 : 0;
    const losesYield = totalStake > 0 ? (guaranteedProfit / totalStake) * 100 : 0;
    const totalYield = totalStake > 0 ? (guaranteedProfit / totalStake) * 100 : 0;
    
    return {
        backWins: backWinProfit,
        backTotal: backStake,
        backLoses: backLoseProfit,
        layWins: layWinProfit,
        layTotal: layStake,
        layLoses: layLoseProfit,
        marketWins: winsProfit,
        marketTotal: totalStake,
        marketLoses: losesProfit,
        netWins: netWinsProfit,
        netTotal: netTotalProfit,
        netLoses: netLosesProfit,
        yieldWins: winsYield,
        yieldTotal: totalYield,
        yieldLoses: losesYield,
        isArbitrage: netWinsProfit > 0 && netLosesProfit > 0,
        isGreenBook: Math.abs(netWinsProfit - netLosesProfit) < 0.01
    };
}

function calculateLayFirst(layOdds, layStake, currentBackOdds, commission) {
    if (!layOdds || !layStake || !currentBackOdds || layOdds <= 1 || currentBackOdds <= 1 || layStake <= 0) {
        return {
            requiredStake: 0,
            guaranteedProfitGross: 0,
            guaranteedProfitNet: 0,
            commissionAmount: 0,
            yieldPercentage: 0,
            selectionWins: 0,
            selectionLoses: 0,
            recommendation: 'Enter all required values'
        };
    }
    
    const liability = layStake * (layOdds - 1);
    const requiredBackStake = liability / (currentBackOdds - 1);
    const guaranteedProfitGross = layStake - requiredBackStake;
    const commissionAmount = (layStake + (requiredBackStake * (currentBackOdds - 1))) * commission;
    const guaranteedProfitNet = guaranteedProfitGross - commissionAmount;
    
    const totalInvestment = layStake + requiredBackStake;
    // Fixed yield calculation: should be ROI based on total investment
    const yieldPercentage = totalInvestment > 0 ? (guaranteedProfitNet / totalInvestment) * 100 : 0;
    
    const selectionWins = -layStake + (requiredBackStake * (currentBackOdds - 1)) - commissionAmount;
    const selectionLoses = layStake - requiredBackStake - commissionAmount;
    
    return {
        requiredStake: requiredBackStake,
        guaranteedProfitGross,
        commissionAmount,
        guaranteedProfitNet,
        yieldPercentage,
        selectionWins,
        selectionLoses,
        recommendation: guaranteedProfitNet > 0 ? 
            `Profitable green-up opportunity (${yieldPercentage.toFixed(1)}% yield)` : 
            `Unprofitable - loss of €${Math.abs(guaranteedProfitNet).toFixed(2)}`
    };
}

function calculateBackFirst(backOdds, backStake, currentLayOdds, commission) {
    if (!backOdds || !backStake || !currentLayOdds || backOdds <= 1 || currentLayOdds <= 1 || backStake <= 0) {
        return {
            requiredStake: 0,
            guaranteedProfitGross: 0,
            guaranteedProfitNet: 0,
            commissionAmount: 0,
            yieldPercentage: 0,
            selectionWins: 0,
            selectionLoses: 0,
            recommendation: 'Enter all required values'
        };
    }
    
    const potentialWin = backStake * (backOdds - 1);
    const requiredLayStake = potentialWin / (currentLayOdds - 1);
    const guaranteedProfitGross = requiredLayStake - backStake;
    const commissionAmount = (requiredLayStake + potentialWin) * commission;
    const guaranteedProfitNet = guaranteedProfitGross - commissionAmount;
    
    const totalInvestment = backStake + requiredLayStake;
    // Fixed yield calculation: should be ROI based on total investment
    const yieldPercentage = totalInvestment > 0 ? (guaranteedProfitNet / totalInvestment) * 100 : 0;
    
    const selectionWins = potentialWin - (requiredLayStake * (currentLayOdds - 1)) - commissionAmount;
    const selectionLoses = -backStake + requiredLayStake - commissionAmount;
    
    return {
        requiredStake: requiredLayStake,
        guaranteedProfitGross,
        commissionAmount,
        guaranteedProfitNet,
        yieldPercentage,
        selectionWins,
        selectionLoses,
        recommendation: guaranteedProfitNet > 0 ? 
            `Profitable green-up opportunity (${yieldPercentage.toFixed(1)}% yield)` : 
            `Unprofitable - loss of €${Math.abs(guaranteedProfitNet).toFixed(2)}`
    };
}

function updateManualModeDisplay(results) {
    const elements = {
        manualBackWins: document.getElementById('manualBackWins'),
        manualBackTotal: document.getElementById('manualBackTotal'),
        manualBackLoses: document.getElementById('manualBackLoses'),
        manualLayWins: document.getElementById('manualLayWins'),
        manualLayTotal: document.getElementById('manualLayTotal'),
        manualLayLoses: document.getElementById('manualLayLoses'),
        manualMarketWins: document.getElementById('manualMarketWins'),
        manualMarketTotal: document.getElementById('manualMarketTotal'),
        manualMarketLoses: document.getElementById('manualMarketLoses'),
        manualNetWins: document.getElementById('manualNetWins'),
        manualNetTotal: document.getElementById('manualNetTotal'),
        manualNetLoses: document.getElementById('manualNetLoses'),
        manualYieldWins: document.getElementById('manualYieldWins'),
        manualYieldTotal: document.getElementById('manualYieldTotal'),
        manualYieldLoses: document.getElementById('manualYieldLoses'),
        marketAnalysis: document.getElementById('marketAnalysis'),
        tradingOpportunity: document.getElementById('tradingOpportunity')
    };
    
    // Update all values
    Object.entries(elements).forEach(([key, element]) => {
        if (!element) return;
        
        if (key.includes('Yield')) {
            const value = results[key.replace('manual', '').toLowerCase()] || 0;
            element.textContent = `${value.toFixed(1)}%`;
            element.className = getYieldClass(value);
        } else if (key.includes('market') || key.includes('Net')) {
            const value = results[key.replace('manual', '').toLowerCase()] || 0;
            element.textContent = formatCurrency(value);
            element.className = getProfitClass(value);
        } else if (key === 'marketAnalysis') {
            element.textContent = results.isGreenBook ? 
                'Perfect green book - guaranteed equal profit!' : 
                results.isArbitrage ? 
                'Arbitrage opportunity detected' : 
                'Standard market position';
            element.className = results.isGreenBook ? 'text-lime-400' : 
                             results.isArbitrage ? 'text-cyan-400' : 
                             'text-gray-400';
        } else if (key === 'tradingOpportunity') {
            if (results.isGreenBook) {
                element.textContent = `Guaranteed profit: ${formatCurrency(results.netTotal)}`;
                element.className = 'text-lime-400';
            } else if (results.isArbitrage) {
                element.textContent = 'Positive expected value on both outcomes';
                element.className = 'text-cyan-400';
            } else {
                element.textContent = 'Risk present - not all outcomes profitable';
                element.className = 'text-yellow-400';
            }
        } else {
            const value = results[key.replace('manual', '').toLowerCase()] || 0;
            element.textContent = formatCurrency(value);
        }
    });
}

function updateAutoModeDisplay(results, mode) {
    const requiredStakeEl = document.getElementById('requiredStake');
    const autoTotalStakeEl = document.getElementById('autoTotalStake');
    const autoNetWinsEl = document.getElementById('autoNetWins');
    const autoNetTotalEl = document.getElementById('autoNetTotal');
    const autoNetLosesEl = document.getElementById('autoNetLoses');
    const autoYieldWinsEl = document.getElementById('autoYieldWins');
    const autoYieldTotalEl = document.getElementById('autoYieldTotal');
    const autoYieldLosesEl = document.getElementById('autoYieldLoses');
    
    if (requiredStakeEl) requiredStakeEl.textContent = formatCurrency(results.requiredStake);
    if (autoTotalStakeEl) autoTotalStakeEl.textContent = formatCurrency(results.requiredStake);
    if (autoNetWinsEl) {
        autoNetWinsEl.textContent = formatCurrency(results.selectionWins);
        autoNetWinsEl.className = getProfitClass(results.selectionWins);
    }
    if (autoNetTotalEl) {
        autoNetTotalEl.textContent = formatCurrency(results.guaranteedProfitNet);
        autoNetTotalEl.className = getProfitClass(results.guaranteedProfitNet);
    }
    if (autoNetLosesEl) {
        autoNetLosesEl.textContent = formatCurrency(results.selectionLoses);
        autoNetLosesEl.className = getProfitClass(results.selectionLoses);
    }
    if (autoYieldWinsEl) {
        autoYieldWinsEl.textContent = `${results.yieldPercentage.toFixed(1)}%`;
        autoYieldWinsEl.className = getYieldClass(results.yieldPercentage);
    }
    if (autoYieldTotalEl) {
        autoYieldTotalEl.textContent = `${results.yieldPercentage.toFixed(1)}%`;
        autoYieldTotalEl.className = getYieldClass(results.yieldPercentage);
    }
    if (autoYieldLosesEl) {
        autoYieldLosesEl.textContent = `${results.yieldPercentage.toFixed(1)}%`;
        autoYieldLosesEl.className = getYieldClass(results.yieldPercentage);
    }
}

// Utility Functions
function formatCurrency(value) {
    return `€${value.toFixed(2)}`;
}

function formatPercentage(value) {
    return `${value.toFixed(1)}%`;
}

function getProfitClass(value) {
    if (value > 0) return 'text-lime-400 profit-glow';
    if (value < 0) return 'text-red-400 danger-glow';
    return 'text-gray-300';
}

function getYieldClass(value) {
    if (value > 5) return 'text-lime-400 profit-glow';
    if (value > 0) return 'text-cyan-400';
    if (value < 0) return 'text-red-400 danger-glow';
    return 'text-gray-300';
}

function parseInput(value) {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? 0 : parsed;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    new TradingPlatform();
});