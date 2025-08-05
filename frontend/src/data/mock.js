export const mockData = {
  getSecurityInfo: (url) => {
    // Simulate different scenarios based on URL
    const isSecureUrl = url.includes('https://') || (!url.includes('http://') && Math.random() > 0.3);
    
    const scenarios = [
      {
        // Secure website scenario
        isHttps: true,
        certificate: {
          isValid: true,
          hasCorrectDomain: true,
          issuer: "Let's Encrypt Authority X3",
          commonName: url.replace(/^https?:\/\//, '').split('/')[0],
          validFrom: "2024-01-15",
          validUntil: "2025-01-15",
          algorithm: "RSA-SHA256",
          keySize: 2048
        },
        securityHeaders: {
          hsts: true,
          xFrameOptions: true,
          contentSecurityPolicy: true,
          xContentTypeOptions: true,
          referrerPolicy: true
        },
        recommendations: [
          {
            title: "Security Headers",
            description: "All essential security headers are properly configured. Great job!"
          }
        ]
      },
      {
        // Partially secure website scenario
        isHttps: true,
        certificate: {
          isValid: true,
          hasCorrectDomain: true,
          issuer: "DigiCert SHA2 Secure Server CA",
          commonName: url.replace(/^https?:\/\//, '').split('/')[0],
          validFrom: "2024-03-01",
          validUntil: "2025-03-01",
          algorithm: "RSA-SHA256",
          keySize: 2048
        },
        securityHeaders: {
          hsts: false,
          xFrameOptions: true,
          contentSecurityPolicy: false,
          xContentTypeOptions: true,
          referrerPolicy: false
        },
        recommendations: [
          {
            title: "Enable HSTS",
            description: "Implement HTTP Strict Transport Security to force HTTPS connections"
          },
          {
            title: "Add Content Security Policy",
            description: "Implement CSP headers to prevent XSS attacks"
          },
          {
            title: "Configure Referrer Policy",
            description: "Set appropriate referrer policy to control information leakage"
          }
        ]
      },
      {
        // Insecure website scenario
        isHttps: false,
        certificate: {
          isValid: false,
          hasCorrectDomain: false,
          issuer: "Self-signed",
          commonName: "localhost",
          validFrom: "2023-01-01",
          validUntil: "2024-01-01",
          algorithm: "RSA-SHA1",
          keySize: 1024
        },
        securityHeaders: {
          hsts: false,
          xFrameOptions: false,
          contentSecurityPolicy: false,
          xContentTypeOptions: false,
          referrerPolicy: false
        },
        recommendations: [
          {
            title: "Critical: Enable HTTPS",
            description: "This website is not using HTTPS. All data transmitted is unencrypted and vulnerable to interception"
          },
          {
            title: "Get Valid SSL Certificate",
            description: "Obtain a valid SSL certificate from a trusted Certificate Authority"
          },
          {
            title: "Implement Security Headers",
            description: "Add all essential security headers to protect against common web vulnerabilities"
          },
          {
            title: "Upgrade Encryption",
            description: "Use modern encryption algorithms and larger key sizes (2048+ bits)"
          }
        ]
      }
    ];

    // Return different scenarios based on URL characteristics
    if (url.includes('http://') || url.includes('insecure') || url.includes('test')) {
      return scenarios[2]; // Insecure scenario
    } else if (isSecureUrl && (url.includes('bank') || url.includes('secure') || url.includes('https'))) {
      return scenarios[0]; // Fully secure scenario
    } else {
      return scenarios[1]; // Partially secure scenario
    }
  }
};