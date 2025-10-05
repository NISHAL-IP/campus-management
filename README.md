# Campus Emergency Alert System

A comprehensive emergency alert system built with HTML, CSS, JavaScript, and designed to integrate with Azure services.

## Features

### Frontend Dashboard
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Real-time Status**: System metrics and active user counts
- **Alert Management**: Create and send emergency alerts with priority levels
- **Recent Alerts**: View history of sent alerts with delivery status
- **Notifications**: System notifications and user feedback
- **Authentication**: Login/logout functionality (frontend simulation)

### Alert Types
- Fire Emergency
- Medical Emergency
- Security Alert
- Weather Alert
- General Alert

### Priority Levels
- **High** (Critical): Red color coding, immediate attention
- **Medium** (Important): Orange color coding, important notices
- **Low** (Information): Green color coding, general information

### Target Audiences
- Students
- Faculty
- Staff
- All Campus

## File Structure

```
campus-emergency-alert-system/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
├── README.md           # This file
└── azure-integration/  # Azure integration guides and examples
    ├── deployment-guide.md
    ├── azure-functions/
    └── configurations/
```

## Quick Start

1. **Clone or download** this project
2. **Open `index.html`** in a modern web browser
3. **Explore the dashboard** features:
   - View system status cards
   - Create emergency alerts using the form
   - Check recent alerts table
   - Monitor system notifications

## Browser Requirements

- Modern browsers supporting CSS Grid and Flexbox
- JavaScript enabled
- Recommended: Chrome 70+, Firefox 65+, Safari 12+, Edge 79+

## Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## Color Scheme

### Primary Colors
- **Emergency Red**: #dc3545
- **Warning Orange**: #fd7e14
- **Success Green**: #28a745
- **Info Blue**: #17a2b8

### Background Colors
- **Primary**: #ffffff
- **Secondary**: #f8f9fa
- **Tertiary**: #e9ecef

## Azure Services Integration

This frontend is designed to integrate with the following Azure services:

### Hosting & Frontend
- **Azure Static Web Apps**: Host the HTML/CSS/JS files
- **Azure CDN**: Content delivery and caching
- **Azure Front Door**: Load balancing and global distribution

### Authentication
- **Azure AD B2C**: User authentication with MFA
- **Custom HTML templates**: Branded login pages

### Backend Services
- **Azure App Service**: Host backend APIs
- **Azure Functions**: Event-driven alert processing
- **Azure SQL Database**: Store user and alert data

### Communication
- **Azure Notification Hubs**: Push notifications to mobile devices
- **Azure Communication Services**: Email and SMS notifications

### Monitoring
- **Application Insights**: Performance monitoring
- **Azure Monitor**: System health and alerting

## Development

### Local Development
1. Use a local web server (not just file:// protocol)
2. Use browser developer tools for debugging
3. Test responsive design on different screen sizes

### Recommended Tools
- **VS Code** with Live Server extension
- **Chrome DevTools** for debugging
- **Lighthouse** for performance auditing

## Security Considerations

### Frontend Security
- Input validation and sanitization
- XSS protection
- Content Security Policy headers
- HTTPS enforcement

### Azure Integration Security
- Managed identities for service connections
- Network Security Groups (NSGs)
- Private endpoints for databases
- TLS 1.2 encryption
- Role-based access control (RBAC)

## Performance Optimization

### Frontend Performance
- Minified CSS and JavaScript
- Optimized images
- Lazy loading where applicable
- Efficient CSS selectors

### Azure Performance
- CDN for static assets
- Database query optimization
- Function app warm-up strategies
- Auto-scaling configurations

## Accessibility Features

- **ARIA labels** for screen readers
- **Keyboard navigation** support
- **High contrast mode** support
- **Reduced motion** preferences
- **Semantic HTML** structure

## Testing

### Frontend Testing
- Cross-browser compatibility
- Responsive design testing
- Form validation testing
- JavaScript functionality testing

### Integration Testing
- API endpoint testing
- Authentication flow testing
- Notification delivery testing
- Database connection testing

## Deployment

### Azure Static Web Apps Deployment
1. Create GitHub repository with your code
2. Create Azure Static Web App resource
3. Connect to GitHub repository
4. Configure build settings
5. Deploy automatically via GitHub Actions

### Environment Configuration
- Development: Local development environment
- Staging: Azure staging slot
- Production: Azure production environment

## Monitoring & Logging

### Frontend Monitoring
- Error tracking with try-catch blocks
- User interaction logging
- Performance metrics
- Console logging for debugging

### Azure Monitoring
- Application Insights for performance
- Azure Monitor for infrastructure
- Custom metrics and alerts
- Log Analytics for detailed logs

## Support & Documentation

### Additional Resources
- Azure documentation: https://docs.microsoft.com/azure/
- HTML5 specification: https://html.spec.whatwg.org/
- CSS Grid guide: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- JavaScript MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript

## License

This project is provided as-is for educational and development purposes. Please ensure compliance with your organization's security and privacy policies when implementing in production environments.

## Version History

- **v1.0.0**: Initial release with basic dashboard functionality
- **v1.1.0**: Added responsive design and accessibility improvements
- **v1.2.0**: Enhanced form validation and notification system

## Contributing

When contributing to this project:
1. Follow the existing code style
2. Test on multiple browsers and devices
3. Ensure accessibility compliance
4. Update documentation as needed

## Contact

For questions about Azure integration or deployment, consult the Azure documentation or contact your Azure administrator.
