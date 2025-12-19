
export enum ClassType {
  CLASS_9 = '9',
  CLASS_10 = '10',
  CLASS_11 = '11',
  CLASS_12 = '12'
}

export enum BoardType {
  CBSE = 'CBSE',
  ICSE = 'ICSE / ISC',
  JKBOSE = 'Jammu & Kashmir Board (JKBOSE)',
  UP_BOARD = 'UP Board',
  BIHAR_BOARD = 'Bihar Board',
  MP_BOARD = 'MP Board',
  RAJASTHAN_BOARD = 'Rajasthan Board',
  MAHARASHTRA_BOARD = 'Maharashtra Board',
  KARNATAKA_BOARD = 'Karnataka Board',
  TAMIL_NADU_BOARD = 'Tamil Nadu Board',
  WEST_BENGAL_BOARD = 'West Bengal Board',
  GUJARAT_BOARD = 'Gujarat Board',
  PUNJAB_BOARD = 'Punjab Board',
  HARYANA_BOARD = 'Haryana Board',
  KERALA_BOARD = 'Kerala Board',
  TELANGANA_BOARD = 'Telangana Board',
  ANDHRA_PRADESH_BOARD = 'Andhra Pradesh Board'
}

export enum LanguageType {
  HINDI = 'Hindi',
  ENGLISH = 'English',
  HINGLISH = 'Hinglish',
  URDU = 'Urdu',
  MARATHI = 'Marathi',
  BENGALI = 'Bengali',
  GUJARATI = 'Gujarati',
  TAMIL = 'Tamil',
  TELUGU = 'Telugu',
  KANNADA = 'Kannada',
  MALAYALAM = 'Malayalam',
  PUNJABI = 'Punjabi'
}

export enum QuestionType {
  VERY_SHORT = 'Very Short (1 Mark)',
  SHORT = 'Short (2-3 Marks)',
  LONG = 'Long (5 Marks)',
  NUMERICAL = 'Numerical',
  MODEL_PAPER = 'Full Model Paper (Board Pattern)'
}

export interface ExamParams {
  classLevel: ClassType;
  board: BoardType;
  subject: string;
  questionType: QuestionType;
  language: LanguageType;
}

export interface GeneratedContent {
  rawText: string;
}
