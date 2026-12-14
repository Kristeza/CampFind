import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/mockData';

export default function LoginScreen() {
  const router = useRouter();
  const { showToast } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const enter = () => router.replace('/(tabs)/home');

  const handleSSO = () => {
    showToast('Authenticated via Campus Single Sign-On!');
    setTimeout(enter, 600);
  };

  const handleAutofill = () => {
    setEmail('alex.morgan@campus.edu');
    setPassword('CampusGuard2026!');
    if (mode === 'register') setFullName('Alex Morgan (Founders Hall #402)');
    showToast('Demo student profile autofilled!');
  };

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) {
      showToast('Please enter your university email and password.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      enter();
    }, 700);
  };

  return (
    <SafeAreaView style={s.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand */}
          <View style={s.brand}>
            <View>
              <Image source={{ uri: ASSETS.logo }} style={s.logo} resizeMode="contain" />
              <View style={s.checkBadge}>
                <Ionicons name="checkmark" size={12} color="#fff" />
              </View>
            </View>
            <View style={s.hubPill}>
              <View style={s.dot} />
              <Text style={s.hubText}>CAMPUS RECOVERY HUB</Text>
            </View>
            <Text style={s.title}>CampFind</Text>
            <Text style={s.tagline}>Your Centralized Campus Lost & Found Network</Text>
          </View>

          {/* SSO */}
          <View style={s.card}>
            <View style={s.rowBetween}>
              <Text style={s.ssoLabel}>INSTANT INSTITUTIONAL SSO</Text>
              <View style={s.officialPill}>
                <Text style={s.officialText}>Official Access</Text>
              </View>
            </View>
            <TouchableOpacity style={s.ssoBtn} onPress={handleSSO} activeOpacity={0.9}>
              <View style={s.shield}>
                <Ionicons name="shield-checkmark" size={18} color={C.primaryFixed} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.ssoTitle}>Continue with Campus ID / SSO</Text>
                <Text style={s.ssoSub}>Direct Shibboleth & CAS Portal</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={s.divider}>
            <View style={s.line} />
            <Text style={s.dividerText}>OR USE STUDENT CREDENTIALS</Text>
            <View style={s.line} />
          </View>

          {/* Form */}
          <View style={s.card}>
            <View style={s.segment}>
              {(['login', 'register'] as const).map((m) => (
                <TouchableOpacity
                  key={m}
                  style={[s.segBtn, mode === m && s.segActive]}
                  onPress={() => setMode(m)}
                >
                  <Text style={[s.segText, mode === m && s.segTextActive]}>
                    {m === 'login' ? 'Student Login' : 'Create Account'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.label}>University Email or Student ID</Text>
            <View style={s.inputWrap}>
              <Ionicons name="id-card-outline" size={18} color={C.outline} />
              <TextInput
                style={s.input}
                placeholder="alex.morgan@campus.edu"
                placeholderTextColor={C.outline}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {mode === 'register' && (
              <>
                <Text style={s.label}>Full Name & Dorm/Campus Residence</Text>
                <View style={s.inputWrap}>
                  <Ionicons name="business-outline" size={18} color={C.outline} />
                  <TextInput
                    style={s.input}
                    placeholder="Alex Morgan (Founders Hall #402)"
                    placeholderTextColor={C.outline}
                    value={fullName}
                    onChangeText={setFullName}
                  />
                </View>
              </>
            )}

            <View style={s.rowBetween}>
              <Text style={s.label}>Password</Text>
              <TouchableOpacity
                onPress={() => showToast('Password reset link sent to @campus.edu inbox')}
              >
                <Text style={s.forgot}>Forgot password?</Text>
              </TouchableOpacity>
            </View>
            <View style={s.inputWrap}>
              <Ionicons name="lock-closed-outline" size={18} color={C.outline} />
              <TextInput
                style={s.input}
                placeholder="Enter student passphrase"
                placeholderTextColor={C.outline}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPw}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPw(!showPw)}>
                <Ionicons
                  name={showPw ? 'eye-off-outline' : 'eye-outline'}
                  size={18}
                  color={C.outline}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={s.rememberRow} onPress={() => setRemember(!remember)}>
              <View style={[s.checkbox, remember && s.checkboxOn]}>
                {remember && <Ionicons name="checkmark" size={12} color="#fff" />}
              </View>
              <Text style={s.rememberText}>Remember on this campus device</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[s.primaryBtn, loading && { opacity: 0.7 }]}
              onPress={handleSubmit}
              disabled={loading}
              activeOpacity={0.9}
            >
              <Text style={s.primaryText}>
                {loading
                  ? 'Verifying with Registrar...'
                  : mode === 'login'
                  ? 'Log In to Campus Network'
                  : 'Create Verified Student Profile'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={s.secondaryBtn}
              onPress={() => setMode(mode === 'login' ? 'register' : 'login')}
            >
              <Text style={s.secondaryText}>
                {mode === 'login' ? 'Register New Student Account' : 'Back to Existing Login'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Demo fill */}
          <View style={s.demo}>
            <View style={{ flex: 1 }}>
              <Text style={s.demoTitle}>Try Instant Demo Fill</Text>
              <Text style={s.demoSub}>Pre-load verified mock student credentials</Text>
            </View>
            <TouchableOpacity style={s.demoBtn} onPress={handleAutofill}>
              <Text style={s.demoBtnText}>Auto Fill ⚡</Text>
            </TouchableOpacity>
          </View>

          {/* Trust */}
          <View style={s.trust}>
            <Text style={s.trustTitle}>
              Authorized partner of University Campus Safety & Student Affairs Office
            </Text>
            <Text style={s.trustSub}>
              Zero commercial profiling. Item handoffs require badge verification.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.surface },
  scroll: { padding: 16, paddingBottom: 40, maxWidth: 500, width: '100%', alignSelf: 'center' },
  brand: { alignItems: 'center', marginBottom: 20, paddingTop: 8 },
  logo: { width: 76, height: 76, borderRadius: 38, backgroundColor: '#fff', padding: 6 },
  checkBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  hubPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: C.high,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 12,
    marginBottom: 8,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.primary },
  hubText: { fontSize: 10, fontWeight: '700', color: C.textVariant, letterSpacing: 0.8 },
  title: { fontSize: 32, fontWeight: '700', color: C.text, letterSpacing: -0.8 },
  tagline: { fontSize: 14, color: C.textVariant, marginTop: 4, textAlign: 'center', maxWidth: 280 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 16, marginBottom: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ssoLabel: { fontSize: 11, fontWeight: '700', color: C.secondary, letterSpacing: 0.4 },
  officialPill: { backgroundColor: C.secondaryFixed, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  officialText: { fontSize: 10, fontWeight: '600', color: '#173bab' },
  ssoBtn: {
    marginTop: 12,
    backgroundColor: C.secondary,
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  shield: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ssoTitle: { fontSize: 14, fontWeight: '700', color: '#fff' },
  ssoSub: { fontSize: 10, color: C.secondaryFixed, marginTop: 1 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 12, paddingHorizontal: 6 },
  line: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: C.highest },
  dividerText: { fontSize: 10, fontWeight: '600', color: C.outline, letterSpacing: 0.5 },
  segment: { flexDirection: 'row', backgroundColor: C.container, borderRadius: 24, padding: 4, marginBottom: 18 },
  segBtn: { flex: 1, paddingVertical: 8, borderRadius: 20, alignItems: 'center' },
  segActive: { backgroundColor: '#fff' },
  segText: { fontSize: 13, fontWeight: '600', color: C.textVariant },
  segTextActive: { color: C.primary },
  label: { fontSize: 12, fontWeight: '700', color: C.text, marginBottom: 6 },
  forgot: { fontSize: 11, color: C.secondary, marginBottom: 6 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.low,
    borderRadius: 24,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 14,
  },
  input: { flex: 1, fontSize: 14, color: C.text, height: '100%' },
  rememberRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 18 },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: C.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: { backgroundColor: C.primary, borderColor: C.primary },
  rememberText: { fontSize: 12, color: C.text },
  primaryBtn: {
    backgroundColor: C.primary,
    borderRadius: 26,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  secondaryBtn: {
    backgroundColor: C.high,
    borderRadius: 24,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: { fontSize: 13, fontWeight: '600', color: C.text },
  demo: {
    backgroundColor: C.low,
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  demoTitle: { fontSize: 12, fontWeight: '700', color: C.text },
  demoSub: { fontSize: 10, color: C.textVariant },
  demoBtn: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  demoBtnText: { fontSize: 11, fontWeight: '700', color: C.primary },
  trust: { backgroundColor: C.container, borderRadius: 20, padding: 16 },
  trustTitle: { fontSize: 12, fontWeight: '700', color: C.text, lineHeight: 16 },
  trustSub: { fontSize: 10, color: C.textVariant, marginTop: 2, lineHeight: 14 },
});