const { withAndroidManifest, withDangerousMod } = require('@expo/config-plugins');
const path = require('path');
const fs = require('fs');

function withNetworkSecurity(config) {
  // Copy network security config to Android resources
  config = withDangerousMod(config, [
    'android',
    async (config) => {
      const networkConfigPath = path.join(config.modRequest.projectRoot, 'network_security_config.xml');
      const androidResXmlPath = path.join(
        config.modRequest.platformProjectRoot,
        'app/src/main/res/xml'
      );

      // Create xml directory if it doesn't exist
      if (!fs.existsSync(androidResXmlPath)) {
        fs.mkdirSync(androidResXmlPath, { recursive: true });
      }

      // Copy network security config
      if (fs.existsSync(networkConfigPath)) {
        const targetPath = path.join(androidResXmlPath, 'network_security_config.xml');
        fs.copyFileSync(networkConfigPath, targetPath);
      }

      return config;
    },
  ]);

  // Modify AndroidManifest.xml
  config = withAndroidManifest(config, (config) => {
    const { manifest } = config.modResults;
    
    if (!manifest.application) {
      manifest.application = [{}];
    }

    const application = manifest.application[0];
    
    // Add network security config and cleartext traffic
    application.$['android:networkSecurityConfig'] = '@xml/network_security_config';
    application.$['android:usesCleartextTraffic'] = 'true';

    return config;
  });

  return config;
}

module.exports = withNetworkSecurity;
