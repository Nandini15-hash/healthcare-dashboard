// Updated script with sample data 
:root {
    --primary-color: #072635;
    --secondary-color: #01F0D0;
    --background-color: #F6F7F8;
    --card-background: #FFFFFF;
    --text-primary: #072635;
    --text-secondary: #686687;
    --border-color: #E5E7EB;
    --success-color: #2E7D32;
    --warning-color: #ED6C02;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: var(--background-color);
    color: var(--text-primary);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
}

.dashboard-container {
    display: grid;
    grid-template-columns: 250px 1fr;
    min-height: 100vh;
}

/* Sidebar Styles */
.sidebar {
    background-color: var(--card-background);
    padding: 24px 16px;
    border-right: 1px solid var(--border-color);
    position: fixed;
    width: 250px;
    height: 100vh;
    overflow-y: auto;
}

.logo {
    font-size: 24px;
    font-weight: 800;
    margin-bottom: 40px;
    color: var(--primary-color);
    text-align: center;
}

.nav-menu {
    list-style: none;
}

.nav-item {
    padding: 14px 16px;
    margin-bottom: 8px;
    border-radius: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: all 0.3s ease;
    font-weight: 500;
}

.nav-item:hover {
    background-color: var(--background-color);
}

.nav-item.active {
    background-color: var(--secondary-color);
    color: var(--primary-color);
    font-weight: 600;
}

/* Main Content Styles */
.main-content {
    padding: 24px;
    margin-left: 250px;
    width: calc(100% - 250px);
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
}

.search-bar {
    flex: 1;
    max-width: 400px;
}

.search-bar input {
    width: 100%;
    padding: 12px 20px;
    border: 1px solid var(--border-color);
    border-radius: 25px;
    font-size: 14px;
    background-color: var(--card-background);
}

.search-bar input:focus {
    outline: none;
    border-color: var(--secondary-color);
}

.user-profile {
    display: flex;
    align-items: center;
    gap: 12px;
    background: var(--card-background);
    padding: 8px 16px;
    border-radius: 25px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.profile-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--secondary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    color: var(--primary-color);
}

/* Patient Overview Section */
.patient-overview {
    display: grid;
    grid-template-columns: 350px 1fr;
    gap: 24px;
    margin-bottom: 32px;
}

.patient-card {
    background: var(--card-background);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    border: 1px solid var(--border-color);
}

.patient-header {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 24px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border-color);
}

.patient-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--secondary-color), #00D4AA);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-color);
}

.patient-info h2 {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 8px;
}

.patient-info p {
    color: var(--text-secondary);
    font-size: 16px;
    margin-bottom: 12px;
}

.contact-info {
    display: flex;
    gap: 16px;
    font-size: 14px;
    color: var(--text-secondary);
}

/* Stats Grid */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
}

.stat-item {
    text-align: center;
    padding: 20px 16px;
    background: var(--background-color);
    border-radius: 12px;
    transition: transform 0.2s ease;
}

.stat-item:hover {
    transform: translateY(-2px);
}

.stat-value {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 8px;
    color: var(--primary-color);
}

.stat-label {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
}

/* Dashboard Grid */
.dashboard-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
}

.chart-container {
    background: var(--card-background);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    border: 1px solid var(--border-color);
    min-height: 500px;
    display: flex;
    flex-direction: column;
}

.chart-title {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 24px;
    color: var(--primary-color);
}

/* Chart specific styles */
#bloodPressureChart {
    width: 100% !important;
    height: 400px !important;
    flex-grow: 1;
}

/* Diagnostics Section */
.diagnostics-section {
    background: var(--card-background);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    border: 1px solid var(--border-color);
}

.section-title {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 20px;
    color: var(--primary-color);
}

.diagnostic-item {
    padding: 20px;
    border-bottom: 1px solid var(--border-color);
    transition: background-color 0.2s ease;
    margin-bottom: 12px;
}

.diagnostic-item:hover {
    background-color: var(--background-color);
}

.diagnostic-item:last-child {
    border-bottom: none;
}

.diagnostic-name {
    font-weight: 600;
    margin-bottom: 8px;
    font-size: 16px;
}

.diagnostic-description {
    color: var(--text-secondary);
    font-size: 14px;
    margin-bottom: 12px;
    line-height: 1.5;
}

.diagnostic-status {
    display: inline-block;
    padding: 6px 16px;
    background: #E8F5E8;
    color: var(--success-color);
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
}

/* Lab Results */
.lab-results {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 10px;
}

.lab-item {
    padding: 12px 20px;
    background: var(--background-color);
    border-radius: 25px;
    font-size: 14px;
    font-weight: 600;
    border: 1px solid var(--border-color);
    transition: all 0.2s ease;
}

.lab-item:hover {
    background: var(--secondary-color);
    color: var(--primary-color);
    transform: translateY(-1px);
}

/* Loading State */
.loading {
    text-align: center;
    padding: 40px;
    color: var(--text-secondary);
    font-size: 16px;
    background: var(--background-color);
    border-radius: 12px;
    margin: 10px 0;
}

.error {
    text-align: center;
    padding: 24px;
    color: #D32F2F;
    background: #FFEBEE;
    border-radius: 12px;
    margin: 20px 0;
    border: 1px solid #FFCDD2;
}

.success {
    text-align: center;
    padding: 24px;
    color: var(--success-color);
    background: #E8F5E8;
    border-radius: 12px;
    margin: 20px 0;
    border: 1px solid #C8E6C9;
}

/* Responsive Design */
@media (max-width: 1024px) {
    .dashboard-container {
        grid-template-columns: 1fr;
    }
    
    .sidebar {
        position: static;
        width: 100%;
        height: auto;
    }
    
    .main-content {
        margin-left: 0;
        width: 100%;
    }
    
    .patient-overview {
        grid-template-columns: 1fr;
    }
    
    .dashboard-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .main-content {
        padding: 16px;
    }
    
    .header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
    }
    
    .search-bar {
        max-width: none;
    }
    
    .stats-grid {
        grid-template-columns: 1fr;
    }
    
    .contact-info {
        flex-direction: column;
        gap: 8px;
    }
    
    #bloodPressureChart {
        height: 300px !important;
    }
}