const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

// Load career dataset from CSV
const loadCareerDataset = () => {
  return new Promise((resolve, reject) => {
    const careers = [];
    const csvPath = path.join(__dirname, '../data/career_dataset.csv');

    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        careers.push({
          career: row.career,
          requiredSkills: row.required_skills.split(',').map(s => s.trim().toLowerCase()),
          interests: row.interests.split(',').map(i => i.trim().toLowerCase()),
          minimumMarks: parseInt(row.minimum_marks) || 50,
          personalityTraits: row.personality_traits.split(',').map(p => p.trim().toLowerCase()),
          description: row.description,
          suggestedCourses: row.suggested_courses.split(',').map(c => c.trim()),
          futureScope: row.future_scope,
          averageSalary: row.average_salary
        });
      })
      .on('end', () => resolve(careers))
      .on('error', reject);
  });
};

// Calculate overlap between two arrays (case-insensitive)
const calculateOverlap = (userArray, careerArray) => {
  if (!userArray || userArray.length === 0 || !careerArray || careerArray.length === 0) return 0;
  const userSet = new Set(userArray.map(item => item.toLowerCase().trim()));
  const matches = careerArray.filter(item => userSet.has(item.toLowerCase().trim()));
  return matches.length / careerArray.length;
};

// Calculate academic score match
const calculateAcademicMatch = (userScores, minimumMarks) => {
  const scores = [];
  if (userScores.tenthMarks) scores.push(userScores.tenthMarks);
  if (userScores.twelfthMarks) scores.push(userScores.twelfthMarks);
  if (userScores.graduationCGPA) scores.push(userScores.graduationCGPA * 10); // Convert CGPA to percentage

  if (scores.length === 0) return 0.5; // Default if no scores provided

  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  if (avgScore >= minimumMarks) {
    // Bonus for exceeding minimum
    return Math.min(1, 0.7 + ((avgScore - minimumMarks) / (100 - minimumMarks)) * 0.3);
  }
  return avgScore / minimumMarks * 0.7;
};

// Calculate personality match
const calculatePersonalityMatch = (userPersonality, careerTraits) => {
  if (!userPersonality || !careerTraits || careerTraits.length === 0) return 0.5;

  const userTraits = [];
  if (userPersonality.introvertExtrovert) userTraits.push(userPersonality.introvertExtrovert.toLowerCase());
  if (userPersonality.workStyle) userTraits.push(userPersonality.workStyle.toLowerCase());
  if (userPersonality.problemSolving) userTraits.push(userPersonality.problemSolving.toLowerCase());

  if (userTraits.length === 0) return 0.5;

  const matches = careerTraits.filter(trait =>
    userTraits.some(userTrait => userTrait.includes(trait) || trait.includes(userTrait))
  );

  return matches.length / Math.max(careerTraits.length, userTraits.length);
};

// Find skills gap (skills user needs to learn)
const findSkillsGap = (userSkills, requiredSkills) => {
  const userSkillSet = new Set([
    ...(userSkills.technicalSkills || []),
    ...(userSkills.nonTechnicalSkills || [])
  ].map(s => s.toLowerCase().trim()));

  return requiredSkills.filter(skill => !userSkillSet.has(skill.toLowerCase().trim()));
};

// Main recommendation function
const generateRecommendations = async (userProfile) => {
  const careers = await loadCareerDataset();

  const allSkills = [
    ...(userProfile.technicalSkills || []),
    ...(userProfile.nonTechnicalSkills || [])
  ];

  const scoredCareers = careers.map(career => {
    // Weight: Skills 40%, Interests 30%, Academic 20%, Personality 10%
    const skillsScore = calculateOverlap(allSkills, career.requiredSkills);
    const interestsScore = calculateOverlap(userProfile.interests || [], career.interests);
    const academicScore = calculateAcademicMatch(
      userProfile.academicScores || {},
      career.minimumMarks
    );
    const personalityScore = calculatePersonalityMatch(
      userProfile.personalityTraits || {},
      career.personalityTraits
    );

    const totalScore =
      (skillsScore * 0.40) +
      (interestsScore * 0.30) +
      (academicScore * 0.20) +
      (personalityScore * 0.10);

    const matchPercentage = Math.round(totalScore * 100);
    const skillsGap = findSkillsGap(
      { technicalSkills: userProfile.technicalSkills, nonTechnicalSkills: userProfile.nonTechnicalSkills },
      career.requiredSkills
    );

    return {
      career: career.career,
      matchPercentage: Math.min(matchPercentage, 98), // Cap at 98%
      description: career.description,
      suggestedSkills: skillsGap.slice(0, 5),
      suggestedCourses: career.suggestedCourses.slice(0, 4),
      futureScope: career.futureScope,
      averageSalary: career.averageSalary,
      breakdown: {
        skillsMatch: Math.round(skillsScore * 100),
        interestsMatch: Math.round(interestsScore * 100),
        academicMatch: Math.round(academicScore * 100),
        personalityMatch: Math.round(personalityScore * 100)
      }
    };
  });

  // Sort by match percentage and return top 5
  return scoredCareers
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 5);
};

module.exports = { generateRecommendations, loadCareerDataset };
