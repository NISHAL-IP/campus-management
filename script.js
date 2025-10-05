// Campus Emergency Alert System - JavaScript
class EmergencyAlertSystem {
    constructor() {
        this.isLoggedIn = false;
        this.currentSection = 'dashboard';
        this.notifications = [];
        this.alertData = {
            statusCards: [
                { title: "Total Active Users", count: "5,247", icon: "users", trend: "+12%" },
                { title: "Active Devices", count: "4,891", icon: "mobile", trend: "+8%" },
                { title: "Alerts Sent Today", count: "3", icon: "bell", trend: "0%" },
                { title: "System Status", status: "Online", color: "green", icon: "check" }
            ],
            recentAlerts: [
                { 
                    time: "10:45 AM", 
                    type: "Fire Emergency", 
                    priority: "High", 
                    message: "Fire detected in Building A - Immediate evacuation required", 
                    status: "Sent", 
                    recipients: 1247 
                },
                { 
                    time: "09:30 AM", 
                    type: "Weather Alert", 
                    priority: "Medium", 
                    message: "Severe thunderstorm warning in effect until 2:00 PM", 
                    status: "Sent", 
                    recipients: 5247 
                },
                { 
                    time: "08:15 AM", 
                    type: "General Alert", 
                    priority: "Low", 
                    message: "Maintenance scheduled for campus network infrastructure", 
                    status: "Failed", 
                    recipients: 0 
                }
            ]
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.updateTimestamp();
        this.startTimestampUpdates();
        this.showInitialNotifications();
        this.initCharacterCount();
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('href').substring(1);
                this.switchSection(section);
            });
        });

        // Login/Logout button
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.toggleLogin());
        }

        // Alert form
        const alertForm = document.getElementById('alertForm');
        if (alertForm) {
            alertForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAlertSubmission();
            });
        }

        // Character count for message textarea
        const messageTextarea = document.getElementById('alertMessage');
        if (messageTextarea) {
            messageTextarea.addEventListener('input', () => this.updateCharacterCount());
        }

        // Modal events
        const modal = document.getElementById('confirmModal');
        const closeModal = document.getElementById('closeModal');
        const cancelAlert = document.getElementById('cancelAlert');
        const confirmAlert = document.getElementById('confirmAlert');

        if (closeModal) {
            closeModal.addEventListener('click', () => this.hideModal());
        }

        if (cancelAlert) {
            cancelAlert.addEventListener('click', () => this.hideModal());
        }

        if (confirmAlert) {
            confirmAlert.addEventListener('click', () => this.confirmAlertSubmission());
        }

        // Close modal when clicking outside
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal();
                }
            });
        }
    }

    switchSection(sectionName) {
        // Update active navigation
        document.querySelectorAll('.nav__link').forEach(link => {
            link.classList.remove('nav__link--active');
        });

        const activeLink = document.querySelector(`a[href="#${sectionName}"]`);
        if (activeLink) {
            activeLink.classList.add('nav__link--active');
        }

        // Show/hide sections (for demo purposes, all sections are visible)
        // In a real implementation, you would show/hide different sections
        this.currentSection = sectionName;

        // Scroll to section
        const section = document.getElementById(sectionName);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Add notification for section change
        this.addNotification('info', `Switched to ${this.formatSectionName(sectionName)} section`, 3000);
    }

    formatSectionName(sectionName) {
        return sectionName
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    toggleLogin() {
        const loginBtn = document.getElementById('loginBtn');
        if (!loginBtn) return;

        this.isLoggedIn = !this.isLoggedIn;

        if (this.isLoggedIn) {
            loginBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
            this.addNotification('success', 'Successfully logged in to Emergency Alert System', 5000);
        } else {
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
            this.addNotification('info', 'Logged out from Emergency Alert System', 3000);
        }
    }

    handleAlertSubmission() {
        const formData = this.getFormData();

        if (!this.validateForm(formData)) {
            return;
        }

        this.showConfirmationModal(formData);
    }

    getFormData() {
        const alertType = document.getElementById('alertType').value;
        const priority = document.getElementById('priority').value;
        const title = document.getElementById('alertTitle').value;
        const message = document.getElementById('alertMessage').value;

        const audienceCheckboxes = document.querySelectorAll('input[name="audience"]:checked');
        const audience = Array.from(audienceCheckboxes).map(cb => cb.value);

        return {
            alertType,
            priority,
            title,
            message,
            audience,
            timestamp: new Date()
        };
    }

    validateForm(formData) {
        const errors = [];

        if (!formData.alertType) {
            errors.push('Alert Type is required');
        }

        if (!formData.priority) {
            errors.push('Priority Level is required');
        }

        if (!formData.title.trim()) {
            errors.push('Alert Title is required');
        }

        if (!formData.message.trim()) {
            errors.push('Alert Message is required');
        }

        if (formData.message.length > 500) {
            errors.push('Message must be 500 characters or less');
        }

        if (formData.audience.length === 0) {
            errors.push('At least one target audience must be selected');
        }

        if (errors.length > 0) {
            this.addNotification('warning', `Form validation errors: ${errors.join(', ')}`, 10000);
            return false;
        }

        return true;
    }

    showConfirmationModal(formData) {
        const modal = document.getElementById('confirmModal');
        const modalDetails = document.getElementById('modalDetails');

        if (!modal || !modalDetails) return;

        // Populate modal with alert details
        const audienceText = formData.audience.includes('all') ? 'All Campus' : formData.audience.join(', ');
        const estimatedRecipients = this.calculateRecipients(formData.audience);

        modalDetails.innerHTML = `
            <strong>Alert Type:</strong> ${this.formatAlertType(formData.alertType)}<br>
            <strong>Priority:</strong> <span class="priority-badge priority-badge--${formData.priority}">${formData.priority.toUpperCase()}</span><br>
            <strong>Title:</strong> ${formData.title}<br>
            <strong>Message:</strong> ${formData.message}<br>
            <strong>Target Audience:</strong> ${audienceText}<br>
            <strong>Estimated Recipients:</strong> ${estimatedRecipients.toLocaleString()}
        `;

        // Store form data for confirmation
        this.pendingAlert = formData;

        // Show modal
        modal.classList.add('modal--visible');
    }

    hideModal() {
        const modal = document.getElementById('confirmModal');
        if (modal) {
            modal.classList.remove('modal--visible');
        }
        this.pendingAlert = null;
    }

    confirmAlertSubmission() {
        if (!this.pendingAlert) return;

        // Simulate alert sending
        this.sendAlert(this.pendingAlert);
        this.hideModal();
        this.clearForm();
        this.addNewAlert(this.pendingAlert);
    }

    sendAlert(alertData) {
        // Simulate API call to send alert
        console.log('Sending alert:', alertData);

        // Show success notification
        const recipients = this.calculateRecipients(alertData.audience);
        this.addNotification('success', `Emergency alert sent successfully to ${recipients.toLocaleString()} recipients`, 10000);

        // Update status cards (simulate)
        this.updateAlertsCount();
    }

    calculateRecipients(audience) {
        const counts = {
            students: 3500,
            faculty: 1200,
            staff: 800,
            all: 5247
        };

        if (audience.includes('all')) {
            return counts.all;
        }

        return audience.reduce((total, group) => total + (counts[group] || 0), 0);
    }

    formatAlertType(type) {
        const types = {
            fire: 'Fire Emergency',
            medical: 'Medical Emergency',
            security: 'Security Alert',
            weather: 'Weather Alert',
            general: 'General Alert'
        };
        return types[type] || type;
    }

    clearForm() {
        const form = document.getElementById('alertForm');
        if (form) {
            form.reset();
            this.updateCharacterCount();
        }
    }

    addNewAlert(alertData) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit', 
            hour12: true 
        });

        const newAlert = {
            time: timeString,
            type: this.formatAlertType(alertData.alertType),
            priority: alertData.priority.charAt(0).toUpperCase() + alertData.priority.slice(1),
            message: alertData.message,
            status: 'Sent',
            recipients: this.calculateRecipients(alertData.audience)
        };

        // Add to the top of recent alerts
        this.alertData.recentAlerts.unshift(newAlert);

        // Keep only the most recent 10 alerts
        if (this.alertData.recentAlerts.length > 10) {
            this.alertData.recentAlerts = this.alertData.recentAlerts.slice(0, 10);
        }

        // Update the table
        this.updateAlertsTable();
    }

    updateAlertsTable() {
        const tableBody = document.querySelector('#alertsTable tbody');
        if (!tableBody) return;

        tableBody.innerHTML = this.alertData.recentAlerts.map(alert => `
            <tr>
                <td>${alert.time}</td>
                <td>${alert.type}</td>
                <td><span class="priority-badge priority-badge--${alert.priority.toLowerCase()}">${alert.priority}</span></td>
                <td class="message-cell">${alert.message}</td>
                <td><span class="status-badge status-badge--${alert.status.toLowerCase() === 'sent' ? 'success' : 'error'}">${alert.status}</span></td>
                <td>${alert.recipients.toLocaleString()}</td>
            </tr>
        `).join('');
    }

    updateAlertsCount() {
        const alertsCard = document.querySelector('.status-card:nth-child(3) .status-card__value');
        if (alertsCard) {
            const currentCount = parseInt(alertsCard.textContent) || 0;
            alertsCard.textContent = (currentCount + 1).toString();
        }
    }

    updateTimestamp() {
        const timestampElement = document.getElementById('timestampValue');
        if (timestampElement) {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            });
            timestampElement.textContent = timeString;
        }
    }

    startTimestampUpdates() {
        // Update timestamp every 30 seconds
        setInterval(() => {
            this.updateTimestamp();
        }, 30000);
    }

    initCharacterCount() {
        this.updateCharacterCount();
    }

    updateCharacterCount() {
        const textarea = document.getElementById('alertMessage');
        const charCount = document.getElementById('charCount');

        if (textarea && charCount) {
            const currentLength = textarea.value.length;
            const maxLength = 500;
            charCount.textContent = `${currentLength}/${maxLength} characters`;

            // Change color based on character count
            if (currentLength > maxLength * 0.9) {
                charCount.style.color = 'var(--color-danger)';
            } else if (currentLength > maxLength * 0.75) {
                charCount.style.color = 'var(--color-warning)';
            } else {
                charCount.style.color = 'var(--color-text-secondary)';
            }
        }
    }

    addNotification(type, message, duration = 5000) {
        const notificationsPanel = document.getElementById('notificationsPanel');
        if (!notificationsPanel) return;

        const notificationId = Date.now() + Math.random();
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.dataset.id = notificationId;

        const iconMap = {
            success: 'fas fa-check-circle',
            info: 'fas fa-info-circle',
            warning: 'fas fa-exclamation-triangle',
            error: 'fas fa-times-circle'
        };

        notification.innerHTML = `
            <div class="notification__icon">
                <i class="${iconMap[type] || 'fas fa-info-circle'}"></i>
            </div>
            <div class="notification__content">${message}</div>
            <button class="notification__close" onclick="alertSystem.removeNotification('${notificationId}')">
                <i class="fas fa-times"></i>
            </button>
        `;

        notificationsPanel.appendChild(notification);

        // Auto-remove notification after specified duration
        if (duration > 0) {
            setTimeout(() => {
                this.removeNotification(notificationId);
            }, duration);
        }

        // Add to notifications array
        this.notifications.push({
            id: notificationId,
            type,
            message,
            timestamp: new Date()
        });
    }

    removeNotification(notificationId) {
        const notification = document.querySelector(`[data-id="${notificationId}"]`);
        if (notification) {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }

        // Remove from notifications array
        this.notifications = this.notifications.filter(n => n.id !== notificationId);
    }

    showInitialNotifications() {
        // Show some initial system notifications
        setTimeout(() => {
            this.addNotification('success', 'Emergency Alert System initialized successfully', 8000);
        }, 1000);

        setTimeout(() => {
            this.addNotification('info', 'System backup completed at 08:00 AM', 6000);
        }, 2000);

        setTimeout(() => {
            this.addNotification('warning', 'Low battery detected on 12 emergency devices - maintenance required', 10000);
        }, 3000);
    }
}

// Add CSS for slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-20px);
        }
    }
`;
document.head.appendChild(style);

// Initialize the Emergency Alert System when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.alertSystem = new EmergencyAlertSystem();
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EmergencyAlertSystem;
}