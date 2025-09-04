// App.js (paste into Snack)
import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Platform, Text } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [loading, setLoading] = useState(true);
  const remoteUrl = 'https://c-credit.vercel.app'; // deployed site from your repo

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" />
          <Text style={{ marginTop: 8 }}>Loading web app…</Text>
        </View>
      )}
      <WebView
        source={{ uri: remoteUrl }}
        style={{ flex: 1 }}
        onLoadEnd={() => setLoading(false)}
        startInLoadingState={true}
        originWhitelist={['*']}
        // allow some features (may be needed for web auth)
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowsInlineMediaPlayback={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: Platform.OS === 'android' ? 0 : 40 },
  loader: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center', zIndex: 2 },
});
