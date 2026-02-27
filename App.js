import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Feather as Icon, MaterialCommunityIcons as MCIcon } from '@expo/vector-icons';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [userType, setUserType] = useState(null);
  const [likedJobs, setLikedJobs] = useState(new Set());

  const jobs = [
    {
      id: 1,
      title: "Barista",
      company: "Café Delight",
      location: "Quezon City",
      salary: "₱15,000 - ₱18,000",
      type: "Full-time",
      posted: "2 hours ago",
      requirements: "Basic customer service",
      description: "Friendly café seeking enthusiastic barista. Training provided!"
    },
    {
      id: 2,
      title: "Delivery Rider",
      company: "QuickDeliver",
      location: "Manila",
      salary: "₱20,000 - ₱25,000",
      type: "Full-time",
      posted: "5 hours ago",
      requirements: "Valid license, own motorcycle",
      description: "Join our growing delivery team. Flexible schedules available."
    },
    {
      id: 3,
      title: "Sales Associate",
      company: "TechHub Store",
      location: "Makati",
      salary: "₱16,000 - ₱20,000",
      type: "Part-time",
      posted: "1 day ago",
      requirements: "Good communication skills",
      description: "Help customers find the perfect tech products. No experience needed."
    },
    {
      id: 4,
      title: "Kitchen Helper",
      company: "Lola's Kitchen",
      location: "Pasig",
      salary: "₱14,000 - ₱16,000",
      type: "Full-time",
      posted: "3 days ago",
      requirements: "Willing to learn",
      description: "Traditional Filipino restaurant needs kitchen support. We'll teach you!"
    }
  ];

  const toggleLike = (jobId) => {
    setLikedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  // Splash Screen
  const SplashScreen = () => (
    <View style={styles.splashScreen}>
      <View style={styles.splashContent}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Icon name="briefcase" size={48} color="#fff" />
          </View>
          <Text style={styles.appName}>JobBridge</Text>
          <Text style={styles.tagline}>Connecting opportunities to job seekers</Text>
        </View>
        
        <View style={styles.splashStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>15K+</Text>
            <Text style={styles.statLabel}>Jobs Posted</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8K+</Text>
            <Text style={styles.statLabel}>Hired</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.primaryBtn} 
          onPress={() => setCurrentScreen('welcome')}
        >
          <Text style={styles.primaryBtnText}>Get Started</Text>
          <Icon name="arrow-right" size={20} color="#0ea5e9" />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Welcome Screen
  const WelcomeScreen = () => (
    <View style={styles.container}>
      <View style={styles.welcomeHeader}>
        <Text style={styles.welcomeTitle}>Welcome to JobBridge</Text>
        <Text style={styles.welcomeSubtitle}>Choose how you'd like to continue</Text>
      </View>

      <View style={styles.userTypeCards}>
        <TouchableOpacity 
          style={styles.typeCard}
          onPress={() => {
            setUserType('seeker');
            setCurrentScreen('login');
          }}
        >
          <View style={[styles.cardIcon, styles.seekerIcon]}>
            <Icon name="user" size={32} color="#fff" />
          </View>
          <Text style={styles.cardTitle}>Job Seeker</Text>
          <Text style={styles.cardSubtitle}>Find your next opportunity</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.typeCard}
          onPress={() => {
            setUserType('recruiter');
            setCurrentScreen('login');
          }}
        >
          <View style={[styles.cardIcon, styles.recruiterIcon]}>
            <Icon name="briefcase" size={32} color="#fff" />
          </View>
          <Text style={styles.cardTitle}>Recruiter</Text>
          <Text style={styles.cardSubtitle}>Post jobs and find talent</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.welcomeFooter}>
        <Text style={styles.footerText}>
          Already have an account? <Text style={styles.link}>Sign in</Text>
        </Text>
      </View>
    </View>
  );

  // Login Screen
  const LoginScreen = () => (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backBtn}
        onPress={() => setCurrentScreen('welcome')}
      >
        <Icon name="arrow-left" size={24} color="#0f172a" />
      </TouchableOpacity>
      
      <View style={styles.loginHeader}>
        <Text style={styles.loginTitle}>Welcome back!</Text>
        <Text style={styles.loginSubtitle}>
          Sign in as {userType === 'seeker' ? 'Job Seeker' : 'Recruiter'}
        </Text>
      </View>

      <View style={styles.loginForm}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Mobile Number or Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your contact"
            placeholderTextColor="#94a3b8"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            placeholderTextColor="#94a3b8"
            secureTextEntry
          />
        </View>

        <View style={styles.formFooter}>
          <Text style={styles.rememberText}>Remember me</Text>
          <Text style={styles.link}>Forgot password?</Text>
        </View>

        <TouchableOpacity 
          style={[styles.primaryBtn, styles.fullBtn]}
          onPress={() => setCurrentScreen(userType === 'seeker' ? 'home' : 'recruiter-home')}
        >
          <Text style={[styles.primaryBtnText, styles.fullBtnText]}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.divider}>or</Text>

        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={styles.signupLink}>
          Don't have an account? <Text style={styles.link}>Sign up</Text>
        </Text>
      </View>
    </View>
  );

  // Home Screen (Job Seeker)
  const HomeScreen = () => (
    <View style={styles.container}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.greetingTitle}>Hi, Juan! 👋</Text>
          <Text style={styles.greetingSubtitle}>Find your next opportunity</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="bell" size={24} color="#334155" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search jobs, companies..."
            placeholderTextColor="#94a3b8"
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Icon name="sliders" size={20} color="#334155" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.quickFilters}
      >
        <TouchableOpacity style={[styles.filterChip, styles.filterChipActive]}>
          <Text style={styles.filterChipTextActive}>All Jobs</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterChipText}>Full-time</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterChipText}>Part-time</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterChipText}>Nearby</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest Opportunities</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <ScrollView style={styles.jobsList}>
        {jobs.map(job => (
          <TouchableOpacity 
            key={job.id}
            style={styles.jobCard}
            onPress={() => setCurrentScreen('job-detail')}
          >
            <View style={styles.jobCardHeader}>
              <View style={styles.companyAvatar}>
                <Text style={styles.avatarText}>{job.company[0]}</Text>
              </View>
              <View style={styles.jobInfo}>
                <Text style={styles.jobTitle}>{job.title}</Text>
                <Text style={styles.companyName}>{job.company}</Text>
              </View>
              <TouchableOpacity 
                onPress={() => toggleLike(job.id)}
                style={styles.likeBtn}
              >
                <MCIcon 
                  name={likedJobs.has(job.id) ? "heart" : "heart-outline"} 
                  size={20} 
                  color={likedJobs.has(job.id) ? "#ef4444" : "#94a3b8"}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.jobDetails}>
              <View style={styles.detailItem}>
                <Icon name="map-pin" size={16} color="#64748b" />
                <Text style={styles.detailText}>{job.location}</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon name="dollar-sign" size={16} color="#64748b" />
                <Text style={styles.detailText}>{job.salary}</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon name="clock" size={16} color="#64748b" />
                <Text style={styles.detailText}>{job.posted}</Text>
              </View>
            </View>

            <View style={styles.jobTags}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>{job.type}</Text>
              </View>
              <View style={[styles.tag, styles.tagHighlight]}>
                <Text style={styles.tagHighlightText}>Quick Apply</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color="#0ea5e9" />
          <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="heart" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Saved</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => setCurrentScreen('messages')}
        >
          <Icon name="message-square" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="user" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Job Detail Screen
  const JobDetailScreen = () => {
    const job = jobs[0];
    return (
      <View style={styles.container}>
        <View style={styles.detailHeader}>
          <TouchableOpacity 
            style={styles.backBtn}
            onPress={() => setCurrentScreen('home')}
          >
            <Icon name="arrow-left" size={24} color="#0f172a" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => toggleLike(job.id)}>
            <MCIcon 
              name={likedJobs.has(job.id) ? "heart" : "heart-outline"} 
              size={24} 
              color={likedJobs.has(job.id) ? "#ef4444" : "#94a3b8"}
            />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.detailContent}>
          <View style={styles.jobHero}>
            <View style={styles.companyLogoLarge}>
              <Text style={styles.logoTextLarge}>{job.company[0]}</Text>
            </View>
            <Text style={styles.heroTitle}>{job.title}</Text>
            <Text style={styles.heroCompany}>{job.company}</Text>
            
            <View style={styles.jobMeta}>
              <View style={styles.metaItem}>
                <Icon name="map-pin" size={18} color="#64748b" />
                <Text style={styles.metaText}>{job.location}</Text>
              </View>
              <View style={styles.metaItem}>
                <Icon name="clock" size={18} color="#64748b" />
                <Text style={styles.metaText}>{job.posted}</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Salary Range</Text>
            <View style={styles.salaryBox}>
              <Icon name="dollar-sign" size={24} color="#0ea5e9" />
              <Text style={styles.salaryText}>{job.salary}</Text>
            </View>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Job Type</Text>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{job.type}</Text>
            </View>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Requirements</Text>
            <Text style={styles.infoText}>{job.requirements}</Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Description</Text>
            <Text style={styles.infoText}>{job.description}</Text>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <View style={styles.applyFooter}>
          <TouchableOpacity 
            style={[styles.secondaryBtn, { flex: 0.4 }]}
            onPress={() => setCurrentScreen('messages')}
          >
            <Icon name="message-square" size={20} color="#334155" />
            <Text style={styles.secondaryBtnText}>Message</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.primaryBtn, styles.fullBtn, { flex: 1 }]}
            onPress={() => setCurrentScreen('apply')}
          >
            <Text style={[styles.primaryBtnText, styles.fullBtnText]}>Apply Now</Text>
            <Icon name="arrow-right" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Apply Screen
  const ApplyScreen = () => (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backBtn}
        onPress={() => setCurrentScreen('job-detail')}
      >
        <Icon name="arrow-left" size={24} color="#0f172a" />
      </TouchableOpacity>
      
      <View style={styles.applyHeader}>
        <Text style={styles.applyTitle}>Quick Apply</Text>
        <Text style={styles.applySubtitle}>Just a few details and you're done!</Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: '66%' }]} />
      </View>

      <ScrollView style={styles.applyForm}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Juan Dela Cruz"
            placeholderTextColor="#94a3b8"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Contact Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="09XX XXX XXXX"
            placeholderTextColor="#94a3b8"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="juan@email.com"
            placeholderTextColor="#94a3b8"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Brief Introduction (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Tell them why you're interested..."
            placeholderTextColor="#94a3b8"
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity 
          style={[styles.primaryBtn, styles.fullBtn]}
          onPress={() => setCurrentScreen('success')}
        >
          <Text style={[styles.primaryBtnText, styles.fullBtnText]}>Submit Application</Text>
          <Icon name="send" size={20} color="#fff" />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );

  // Success Screen
  const SuccessScreen = () => (
    <View style={[styles.container, styles.centerContent]}>
      <View style={styles.successIcon}>
        <Text style={styles.successCheckmark}>✓</Text>
      </View>
      <Text style={styles.successTitle}>Application Sent!</Text>
      <Text style={styles.successText}>
        Your application has been submitted to Café Delight. The recruiter will review and message you soon.
      </Text>
      
      <View style={styles.successActions}>
        <TouchableOpacity 
          style={[styles.primaryBtn, styles.fullBtn]}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={[styles.primaryBtnText, styles.fullBtnText]}>Browse More Jobs</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.secondaryBtn, styles.fullBtnSecondary]}
          onPress={() => setCurrentScreen('messages')}
        >
          <Text style={styles.secondaryBtnText}>Go to Messages</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Messages Screen
  const MessagesScreen = () => (
    <View style={styles.container}>
      <View style={styles.messagesHeader}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => setCurrentScreen('home')}
        >
          <Icon name="arrow-left" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.messagesTitle}>Messages</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="search" size={24} color="#334155" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.messagesList}>
        <TouchableOpacity style={[styles.messageItem, styles.messageItemActive]}>
          <View style={styles.messageAvatar}>
            <Text style={styles.avatarText}>CD</Text>
          </View>
          <View style={styles.messageInfo}>
            <Text style={styles.messageName}>Café Delight</Text>
            <Text style={styles.messagePreview}>Thank you for applying! We'd like to...</Text>
          </View>
          <View style={styles.messageMeta}>
            <Text style={styles.messageTime}>2m</Text>
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>2</Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.messageItem}>
          <View style={styles.messageAvatar}>
            <Text style={styles.avatarText}>QD</Text>
          </View>
          <View style={styles.messageInfo}>
            <Text style={styles.messageName}>QuickDeliver</Text>
            <Text style={styles.messagePreview}>Hi Juan! Your application looks great...</Text>
          </View>
          <View style={styles.messageMeta}>
            <Text style={styles.messageTime}>1h</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.messageItem}>
          <View style={styles.messageAvatar}>
            <Text style={styles.avatarText}>TS</Text>
          </View>
          <View style={styles.messageInfo}>
            <Text style={styles.messageName}>TechHub Store</Text>
            <Text style={styles.messagePreview}>Can you come for an interview on...</Text>
          </View>
          <View style={styles.messageMeta}>
            <Text style={styles.messageTime}>2d</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => setCurrentScreen('home')}
        >
          <Icon name="home" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="heart" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Saved</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="message-square" size={24} color="#0ea5e9" />
          <Text style={[styles.navText, styles.navTextActive]}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="user" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Recruiter Home Screen
  const RecruiterHomeScreen = () => (
    <View style={styles.container}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.greetingTitle}>Hi, Maria! 👋</Text>
          <Text style={styles.greetingSubtitle}>Café Delight</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="bell" size={24} color="#334155" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <View style={styles.statsCards}>
        <View style={[styles.statCard, styles.statCardActive]}>
          <View style={styles.statIconContainer}>
            <Icon name="briefcase" size={24} color="#fff" />
          </View>
          <View>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Active Jobs</Text>
          </View>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, styles.statIconInactive]}>
            <Icon name="user" size={24} color="#0ea5e9" />
          </View>
          <View>
            <Text style={[styles.statValue, styles.statValueInactive]}>48</Text>
            <Text style={[styles.statLabel, styles.statLabelInactive]}>Applications</Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your Job Posts</Text>
        <TouchableOpacity 
          style={styles.postBtn}
          onPress={() => setCurrentScreen('post-job')}
        >
          <Icon name="plus" size={20} color="#fff" />
          <Text style={styles.postBtnText}>Post Job</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.recruiterJobsList}>
        <View style={styles.recruiterJobCard}>
          <View style={styles.jobCardTop}>
            <View>
              <Text style={styles.recruiterJobTitle}>Barista</Text>
              <Text style={styles.jobPosted}>Posted 2 hours ago</Text>
            </View>
            <View style={styles.jobStatusActive}>
              <Text style={styles.statusTextActive}>Active</Text>
            </View>
          </View>
          
          <View style={styles.jobCardStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24</Text>
              <Text style={styles.statText}>Views</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statText}>Applications</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statText}>New</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.viewBtn}>
            <Text style={styles.viewBtnText}>View Applications →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.recruiterJobCard}>
          <View style={styles.jobCardTop}>
            <View>
              <Text style={styles.recruiterJobTitle}>Kitchen Helper</Text>
              <Text style={styles.jobPosted}>Posted 1 week ago</Text>
            </View>
            <View style={styles.jobStatus}>
              <Text style={styles.statusText}>Active</Text>
            </View>
          </View>
          
          <View style={styles.jobCardStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>156</Text>
              <Text style={styles.statText}>Views</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>42</Text>
              <Text style={styles.statText}>Applications</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statText}>New</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.viewBtn}>
            <Text style={styles.viewBtnText}>View Applications →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color="#0ea5e9" />
          <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="briefcase" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Jobs</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="message-square" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="user" size={24} color="#94a3b8" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Post Job Screen
  const PostJobScreen = () => (
    <View style={styles.container}>
      <View style={styles.postHeader}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => setCurrentScreen('recruiter-home')}
        >
          <Icon name="arrow-left" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.postTitle}>Post a Job</Text>
        <TouchableOpacity>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.postForm}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Job Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Barista, Delivery Rider"
            placeholderTextColor="#94a3b8"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Salary Range *</Text>
          <View style={styles.salaryInputs}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="₱ From"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
            />
            <Text style={styles.salaryTo}>to</Text>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="₱ To"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Location *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Quezon City"
            placeholderTextColor="#94a3b8"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Job Description</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Describe the role and responsibilities..."
            placeholderTextColor="#94a3b8"
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity 
          style={[styles.primaryBtn, styles.fullBtn]}
          onPress={() => setCurrentScreen('recruiter-home')}
        >
          <Text style={[styles.primaryBtnText, styles.fullBtnText]}>Publish Job</Text>
          <Icon name="arrow-right" size={20} color="#fff" />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen />;
      case 'welcome': return <WelcomeScreen />;
      case 'login': return <LoginScreen />;
      case 'home': return <HomeScreen />;
      case 'job-detail': return <JobDetailScreen />;
      case 'apply': return <ApplyScreen />;
      case 'success': return <SuccessScreen />;
      case 'messages': return <MessagesScreen />;
      case 'recruiter-home': return <RecruiterHomeScreen />;
      case 'post-job': return <PostJobScreen />;
      default: return <SplashScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {renderScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Splash Screen
  splashScreen: {
    flex: 1,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  splashContent: {
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoCircle: {
    width: 120,
    height: 120,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 30,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  appName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    fontWeight: '500',
  },
  splashStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 48,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#fff',
    opacity: 0.8,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },

  // Buttons
  primaryBtn: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 16,
    gap: 8,
  },
  primaryBtnText: {
    color: '#0ea5e9',
    fontSize: 17,
    fontWeight: '700',
  },
  fullBtn: {
    width: '100%',
    backgroundColor: '#0ea5e9',
  },
  fullBtnText: {
    color: '#fff',
  },
  secondaryBtn: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  secondaryBtnText: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '600',
  },
  fullBtnSecondary: {
    width: '100%',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    backgroundColor: '#ef4444',
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#fff',
  },

  // Welcome Screen
  welcomeHeader: {
    marginBottom: 40,
    marginTop: 40,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  userTypeCards: {
    gap: 16,
    marginBottom: 32,
  },
  typeCard: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 20,
    padding: 24,
  },
  cardIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  seekerIcon: {
    backgroundColor: '#0ea5e9',
  },
  recruiterIcon: {
    backgroundColor: '#f59e0b',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 15,
    color: '#64748b',
  },
  welcomeFooter: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 15,
    color: '#64748b',
  },
  link: {
    color: '#0ea5e9',
    fontWeight: '600',
  },

  // Login Screen
  loginHeader: {
    marginBottom: 32,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  loginSubtitle: {
    fontSize: 15,
    color: '#64748b',
  },
  loginForm: {
    gap: 20,
  },
  formGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  input: {
    padding: 14,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    fontSize: 15,
    color: '#0f172a',
    backgroundColor: '#fff',
  },
  textarea: {
    height: 100,
    textAlignVertical: 'top',
  },
  formFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rememberText: {
    fontSize: 14,
    color: '#64748b',
  },
  divider: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 14,
  },
  signupLink: {
    textAlign: 'center',
    fontSize: 14,
    color: '#64748b',
  },

  // Home Screen
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greetingTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 15,
    color: '#64748b',
  },
  searchContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0f172a',
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  quickFilters: {
    marginBottom: 24,
    flexGrow: 0,
  },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    backgroundColor: '#fff',
    marginRight: 10,
  },
  filterChipActive: {
    backgroundColor: '#0ea5e9',
    borderColor: '#0ea5e9',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  filterChipTextActive: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  seeAll: {
    fontSize: 14,
    color: '#0ea5e9',
    fontWeight: '600',
  },
  jobsList: {
    flex: 1,
  },
  jobCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  jobCardHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  companyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  jobInfo: {
    flex: 1,
    marginLeft: 12,
  },
  jobTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  companyName: {
    fontSize: 14,
    color: '#64748b',
  },
  likeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  jobDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#64748b',
  },
  jobTags: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  tagHighlight: {
    backgroundColor: '#dbeafe',
  },
  tagHighlightText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0ea5e9',
  },

  // Bottom Navigation
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingBottom: 20,
    paddingTop: 12,
    paddingHorizontal: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    padding: 8,
  },
  navText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94a3b8',
  },
  navTextActive: {
    color: '#0ea5e9',
  },

  // Job Detail Screen
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  detailContent: {
    flex: 1,
  },
  jobHero: {
    alignItems: 'center',
    marginBottom: 32,
  },
  companyLogoLarge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoTextLarge: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  heroCompany: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 16,
  },
  jobMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    color: '#64748b',
  },
  infoSection: {
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 24,
  },
  salaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: '#dbeafe',
    borderRadius: 12,
  },
  salaryText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0ea5e9',
  },
  applyFooter: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },

  // Apply Screen
  applyHeader: {
    marginBottom: 24,
  },
  applyTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  applySubtitle: {
    fontSize: 15,
    color: '#64748b',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e2e8f0',
    borderRadius: 2,
    marginBottom: 32,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0ea5e9',
    borderRadius: 2,
  },
  applyForm: {
    flex: 1,
  },

  // Success Screen
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  successCheckmark: {
    fontSize: 48,
    color: '#fff',
    fontWeight: 'bold',
  },
  successTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12,
    textAlign: 'center',
  },
  successText: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 300,
  },
  successActions: {
    width: '100%',
    gap: 12,
  },

  // Messages Screen
  messagesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  messagesTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  messagesList: {
    flex: 1,
  },
  messageItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  messageItemActive: {
    backgroundColor: '#f0f9ff',
    borderWidth: 2,
    borderColor: '#0ea5e9',
  },
  messageAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageInfo: {
    flex: 1,
    marginLeft: 12,
  },
  messageName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  messagePreview: {
    fontSize: 14,
    color: '#64748b',
  },
  messageMeta: {
    alignItems: 'flex-end',
    gap: 4,
  },
  messageTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  unreadBadge: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    minWidth: 20,
  },
  unreadText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },

  // Recruiter Screens
  statsCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statCardActive: {
    backgroundColor: '#0ea5e9',
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statIconInactive: {
    backgroundColor: '#f1f5f9',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  statValueInactive: {
    color: '#0f172a',
  },
  statLabelInactive: {
    color: '#64748b',
  },
  postBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#0ea5e9',
  },
  postBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  recruiterJobsList: {
    flex: 1,
  },
  recruiterJobCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  jobCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  recruiterJobTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  jobPosted: {
    fontSize: 13,
    color: '#94a3b8',
  },
  jobStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
  },
  jobStatusActive: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#dcfce7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  statusTextActive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16a34a',
  },
  jobCardStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
    textAlign: 'center',
  },
  statText: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  viewBtn: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    backgroundColor: '#fff',
  },
  viewBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0ea5e9',
    textAlign: 'center',
  },

  // Post Job Screen
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  postTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    marginLeft: 16,
  },
  saveText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  postForm: {
    flex: 1,
  },
  salaryInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  salaryTo: {
    fontSize: 14,
    color: '#94a3b8',
  },
});
