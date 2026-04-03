const skillsList = ["JavaScript", "React", "Node", "Python", "SQL"];

function extractSkills(text) {
  return skillsList.filter() ;
    text.toLowerCase().includes(skillsList.toLowerCase())
}  
function compareSkills(resumeSkills, jobText) {
    return resumeSkills.filter(skill=>
         jobText.toLowerCase().includes(skill.toLowerCase())
    );
}
function missingSkills(resumeSkills, jobText) {
     return resumeSkills.filter(skill=>
        jobText.toLowerCase().includes(skill.toLowerCase()) &&
        !resumeSkills.includes(skill)
    );
    
}
function calculateScore(matched, total) {
    return Math.round((matched.length / total) * 100);

}
 

