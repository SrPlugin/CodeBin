export const languages = [
  { id: 'text', name: 'Text', color: '#64748b' },
  { id: 'javascript', name: 'JavaScript', color: '#f7df1e', icon: 'js' },
  { id: 'typescript', name: 'TypeScript', color: '#3178c6', icon: 'ts' },
  { id: 'java', name: 'Java', color: '#007396', icon: 'java' },
  { id: 'go', name: 'Go', color: '#00add8', icon: 'go' },
  { id: 'python', name: 'Python', color: '#3776ab', icon: 'python' },
  { id: 'dart', name: 'Dart', color: '#0175c2', icon: 'dart' },
  { id: 'rust', name: 'Rust', color: '#dea584', icon: 'rust' },
  { id: 'c', name: 'C', color: '#a8b9cc', icon: 'c' },
  { id: 'cpp', name: 'C++', color: '#00599c', icon: 'cpp' },
  { id: 'csharp', name: 'C#', color: '#239120', icon: 'csharp' },
  { id: 'php', name: 'PHP', color: '#777bb4', icon: 'php' },
  { id: 'ruby', name: 'Ruby', color: '#cc342d', icon: 'ruby' },
  { id: 'swift', name: 'Swift', color: '#f05138', icon: 'swift' },
  { id: 'kotlin', name: 'Kotlin', color: '#7f52ff', icon: 'kotlin' },
  { id: 'scala', name: 'Scala', color: '#dc322f', icon: 'scala' },
  { id: 'html', name: 'HTML', color: '#e34f26', icon: 'html' },
  { id: 'css', name: 'CSS', color: '#1572b6', icon: 'css' },
  { id: 'sql', name: 'SQL', color: '#336791', icon: 'database' },
  { id: 'markdown', name: 'Markdown', color: '#083fa1', icon: 'file-text' },
  { id: 'bash', name: 'Bash', color: '#4eaa25', icon: 'terminal' },
  { id: 'json', name: 'JSON', color: '#fbc02d', icon: 'braces' },
];

export function getLanguage(id: string) {
  return languages.find((l) => l.id === id) || languages[0];
}
