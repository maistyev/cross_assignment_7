import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { ProgressBar } from '@/components/features/ProgressBar';
import { LESSONS } from '@/constants/lessons';
import { SCREENS } from '@/navigation/screens.constants';
import { RootStackParamList } from '@/navigation';
import { useAppSelector } from '@/store/hooks';
import { selectCompletedLessons, selectLearningProgressPercentage } from '@/store/selectors/learning';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const LearnScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const completedLessons = useAppSelector(selectCompletedLessons);
  const progressPercentage = useAppSelector(selectLearningProgressPercentage);
  const progress = progressPercentage / 100;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: 16,
      paddingTop: 48,
      backgroundColor: theme.colors.primary,
    },
    headerTitle: {
      color: '#FFF',
    },
    progressCard: {
      margin: 16,
      padding: 16,
    },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    progressText: {
      marginBottom: 12,
      color: theme.colors.onSurface,
    },
    section: {
      margin: 16,
      marginTop: 0,
    },
    sectionTitle: {
      marginBottom: 12,
      color: theme.colors.onSurface,
    },
    lessonCard: {
      marginBottom: 12,
    },
    lessonButton: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
    },
    lessonIcon: {
      marginRight: 16,
    },
    lessonContent: {
      flex: 1,
    },
    lessonDescription: {
      color: theme.colors.onSurfaceVariant,
      marginTop: 4,
    },
    completedBadge: {
      marginLeft: 8,
      color: '#4CAF50',
      fontWeight: 'bold',
    },
  });

  return (
    <ScrollView style={styles.container}>
      {/* Заголовок */}
      <View style={styles.header}>
        <AppText variant="headlineMedium" style={styles.headerTitle}>
          Навчання
        </AppText>
      </View>

      {/* Загальний прогрес */}
      <AppCard style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <AppText variant="titleMedium">Загальний прогрес</AppText>
          <AppText variant="titleSmall" style={styles.progressText}>
            {completedLessons.length} / {LESSONS.length}
          </AppText>
        </View>
        <ProgressBar progress={progress} />
      </AppCard>

      {/* Список уроків */}
      <View style={styles.section}>
        {LESSONS.map((lesson) => {
          const isCompleted = completedLessons.includes(lesson.id);

          return (
            <AppCard
              key={lesson.id}
              style={styles.lessonCard}
              onPress={() => {
                navigation.navigate(SCREENS.LESSON, {
                  lessonId: lesson.id,
                });
              }}
            >
              <View style={styles.lessonContent}>
                <View>
                  <AppText variant="titleMedium">{lesson.title}</AppText>
                  <AppText variant="bodySmall" style={styles.lessonDescription}>
                    {lesson.description}
                  </AppText>
                </View>

                {isCompleted && (
                  <AppText variant="labelLarge" style={styles.completedBadge}>
                    ✓ Завершено
                  </AppText>
                )}
              </View>
            </AppCard>
          );
        })}
      </View>
    </ScrollView>
  );
};
