import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, SafeAreaView, Alert
} from 'react-native';

const tasks = [
  'Complete app architecture',
  'Design reusable components',
  'Test application screens',
];

const projects = [
  {
    title: 'Intern Companion App',
    detail: 'Manage internship tasks, deadlines and mentor updates.',
    status: 'In Progress',
  },
  {
    title: 'Field Operations App',
    detail: 'Record field activities and track operational progress.',
    status: 'Upcoming',
  },
  {
    title: 'Student Productivity App',
    detail: 'Organize tasks and improve student productivity.',
    status: 'Upcoming',
  },
];

// Reusable components
function Header({ title }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={styles.subtitle}>MEGSYRA INTERN COMPANION</Text>
    </View>
  );
}

function AppButton({ title, onPress, color = '#2563EB' }) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function InfoCard({ title, description, status }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
      {status && <Text style={styles.status}>{status}</Text>}
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [completed, setCompleted] = useState([]);

  const login = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Required', 'Please enter your name and email.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Invalid Email', 'Enter a valid email address.');
      return;
    }

    setScreen('home');
  };

  const toggleTask = (index) => {
    setCompleted(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    );
  };

  const renderContent = () => {
    switch (screen) {
      case 'home':
        return (
          <>
            <Header title="Dashboard" />
            <Text style={styles.heading}>Hello, {name}!</Text>
            <Text style={styles.description}>
              Welcome to your internship dashboard.
            </Text>
            <InfoCard
              title="My Tasks"
              description={`${completed.length} of ${tasks.length} tasks completed`}
            />
            <InfoCard
              title="My Projects"
              description="Track your internship projects."
            />
            <InfoCard
              title="Announcements"
              description="Stay updated with important news."
            />
          </>
        );

      case 'tasks':
        return (
          <>
            <Header title="My Tasks" />
            <Text style={styles.heading}>Task Management</Text>
            <Text style={styles.description}>
              Tap a task to mark it complete.
            </Text>
            {tasks.map((task, index) => (
              <TouchableOpacity
                key={index}
                style={styles.card}
                onPress={() => toggleTask(index)}
              >
                <Text style={styles.cardTitle}>
                  {completed.includes(index) ? '☑ ' : '☐ '}
                  {task}
                </Text>
                <Text style={styles.cardDescription}>
                  {completed.includes(index) ? 'Completed' : 'Pending'}
                </Text>
              </TouchableOpacity>
            ))}
            <InfoCard
              title="Progress"
              description={`${completed.length}/${tasks.length} tasks completed`}
            />
          </>
        );

      case 'projects':
        return (
          <>
            <Header title="My Projects" />
            <Text style={styles.heading}>Project Catalogue</Text>
            {projects.map((project, index) => (
              <InfoCard
                key={index}
                title={project.title}
                description={project.detail}
                status={project.status}
              />
            ))}
          </>
        );

      case 'profile':
        return (
          <>
            <Header title="My Profile" />
            <View style={styles.profile}>
              <Text style={styles.avatar}>
                {name.charAt(0).toUpperCase()}
              </Text>
              <Text style={styles.heading}>{name}</Text>
              <Text style={styles.description}>Intern</Text>
            </View>
            <InfoCard title="Name" description={name} />
            <InfoCard title="Email" description={email} />
            <InfoCard title="Role" description="Intern" />
            <AppButton
              title="Logout"
              color="#DC2626"
              onPress={() => setScreen('welcome')}
            />
          </>
        );

      default:
        return null;
    }
  };

  if (screen === 'welcome' || screen === 'login') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.welcome}>
          {screen === 'welcome' ? (
            <>
              <Text style={styles.logo}>MEGSYRA</Text>
              <Text style={styles.heading}>Welcome Intern!</Text>
              <Text style={styles.description}>
                Manage your internship tasks, projects and updates
                in one place.
              </Text>
              <AppButton
                title="Get Started"
                onPress={() => setScreen('login')}
              />
            </>
          ) : (
            <>
              <Header title="Login" />
              <Text style={styles.label}>Your Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
              />
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <AppButton title="Login" onPress={login} />
              <AppButton
                title="Back"
                color="#64748B"
                onPress={() => setScreen('welcome')}
              />
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  const tabs = [
    { id: 'home', label: 'Home', icon: '⌂' },
    { id: 'tasks', label: 'Tasks', icon: '✓' },
    { id: 'projects', label: 'Projects', icon: '▣' },
    { id: 'profile', label: 'Profile', icon: '●' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        {renderContent()}
      </ScrollView>

      <View style={styles.navigation}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => setScreen(tab.id)}
          >
            <Text style={[
              styles.tabIcon,
              screen === tab.id && styles.activeTab
            ]}>
              {tab.icon}
            </Text>
            <Text style={[
              styles.tabText,
              screen === tab.id && styles.activeTab
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcome: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
    marginBottom: 25,
  },
  header: {
    backgroundColor: '#1E3A8A',
    padding: 22,
    borderRadius: 14,
    marginBottom: 25,
  },
  headerTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#BFDBFE',
    marginTop: 8,
    fontSize: 11,
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F172A',
    marginVertical: 12,
  },
  description: {
    color: '#64748B',
    fontSize: 16,
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  cardDescription: {
    color: '#64748B',
    marginTop: 8,
    fontSize: 14,
  },
  status: {
    color: '#0F766E',
    marginTop: 10,
    fontWeight: 'bold',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#334155',
  },
  input: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 18,
    fontSize: 16,
  },
  navigation: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  tab: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 5,
  },
  tabIcon: {
    fontSize: 22,
    color: '#64748B',
  },
  tabText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  activeTab: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  profile: {
    alignItems: 'center',
    padding: 15,
  },
  avatar: {
    backgroundColor: '#2563EB',
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
    width: 75,
    height: 75,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 40,
    overflow: 'hidden',
  },
});
