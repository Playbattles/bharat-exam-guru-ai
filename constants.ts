
import { BoardType, ClassType, QuestionType, LanguageType } from './types';

// Precise Subject Mapping per Board and Class
export const SUBJECTS_MAP: Record<string, Record<ClassType, string[]>> = {
  [BoardType.JKBOSE]: {
    [ClassType.CLASS_9]: ['English', 'Mathematics', 'Science', 'Social Science', 'Urdu', 'Hindi'],
    [ClassType.CLASS_10]: ['English', 'Mathematics', 'Science', 'Social Science', 'Urdu', 'Hindi'],
    [ClassType.CLASS_11]: ['English', 'Environmental Science', 'Physics', 'Chemistry', 'Biology', 'Mathematics', 'Accountancy', 'Business Studies', 'Economics', 'History', 'Political Science', 'Geography', 'Sociology', 'Urdu', 'Hindi', 'Computer Science'],
    [ClassType.CLASS_12]: ['English', 'Environmental Science', 'Physics', 'Chemistry', 'Biology', 'Mathematics', 'Accountancy', 'Business Studies', 'Economics', 'History', 'Political Science', 'Geography', 'Sociology', 'Urdu', 'Hindi', 'Computer Science']
  },
  [BoardType.CBSE]: {
    [ClassType.CLASS_9]: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Sanskrit', 'AI / IT'],
    [ClassType.CLASS_10]: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Sanskrit', 'AI / IT'],
    [ClassType.CLASS_11]: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Accountancy', 'Economics', 'Business Studies', 'History', 'Geography', 'Political Science', 'Sociology', 'Psychology', 'Computer Science', 'Applied Math'],
    [ClassType.CLASS_12]: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Accountancy', 'Economics', 'Business Studies', 'History', 'Geography', 'Political Science', 'Sociology', 'Psychology', 'Computer Science', 'Physical Education']
  },
  // Default for other boards (Standard NCERT Based)
  'DEFAULT': {
    [ClassType.CLASS_9]: ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi'],
    [ClassType.CLASS_10]: ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi'],
    [ClassType.CLASS_11]: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English', 'Accountancy', 'Economics', 'Business Studies', 'History', 'Political Science'],
    [ClassType.CLASS_12]: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English', 'Accountancy', 'Economics', 'Business Studies', 'History', 'Political Science']
  }
};

export const BOARDS = Object.values(BoardType);
export const LANGUAGES = Object.values(LanguageType);
export const QUESTION_TYPES = Object.values(QuestionType);

export const APP_THEME = {
  primary: 'bg-indigo-900',
  accent: 'bg-amber-400',
  textPrimary: 'text-indigo-900',
  textAccent: 'text-amber-500'
};
