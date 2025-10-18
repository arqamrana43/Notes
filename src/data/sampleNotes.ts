import { Note } from "@/types/note";

export const sampleNotes: Note[] = [
  {
    id: "1",
    title: "Getting Started with MemoVault",
    content: `<h1>Welcome to MemoVault</h1>
<p>MemoVault is your personal space for organizing thoughts, ideas, and information. Here are some key features to get you started:</p>

<h2>Rich Text Formatting</h2>
<ul>
  <li><strong>Bold text</strong> for emphasis</li>
  <li><em>Italic text</em> for subtle emphasis</li>
  <li><s>Strikethrough</s> for completed items</li>
  <li><code>Inline code</code> for technical notes</li>
</ul>

<h2>Organization Tips</h2>
<ol>
  <li>Create folders to group related notes</li>
  <li>Use descriptive titles for easy searching</li>
  <li>Take advantage of auto-save - your work is always preserved</li>
  <li>Drag and drop to reorganize your notes</li>
</ol>

<blockquote>
  Pro tip: Use keyboard shortcuts like Cmd/Ctrl + N for new notes and Cmd/Ctrl + S to manually save!
</blockquote>

<h3>What's Next?</h3>
<p>Start creating your own notes and folders. Everything syncs automatically, so you can focus on what matters - capturing your ideas.</p>`,
    parentId: null,
    isFolder: false,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
  },
  {
    id: "2",
    title: "Productivity",
    content: "",
    parentId: null,
    isFolder: true,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
  {
    id: "3",
    title: "Task Management Strategies",
    content: `<h1>Effective Task Management</h1>

<h2>The Eisenhower Matrix</h2>
<p>Prioritize tasks based on urgency and importance:</p>

<table>
  <thead>
    <tr>
      <th>Quadrant</th>
      <th>Description</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Urgent & Important</td>
      <td>Crisis, deadlines, problems</td>
      <td>Do immediately</td>
    </tr>
    <tr>
      <td>Not Urgent & Important</td>
      <td>Planning, relationships, growth</td>
      <td>Schedule time</td>
    </tr>
    <tr>
      <td>Urgent & Not Important</td>
      <td>Interruptions, some emails</td>
      <td>Delegate if possible</td>
    </tr>
    <tr>
      <td>Not Urgent & Not Important</td>
      <td>Time wasters, busy work</td>
      <td>Eliminate</td>
    </tr>
  </tbody>
</table>

<h2>Daily Planning Methods</h2>
<ul>
  <li><strong>Time Blocking:</strong> Assign specific time slots to tasks</li>
  <li><strong>Pomodoro Technique:</strong> Work in 25-minute focused intervals</li>
  <li><strong>Eat the Frog:</strong> Tackle your hardest task first</li>
  <li><strong>Two-Minute Rule:</strong> If it takes less than 2 minutes, do it now</li>
</ul>

<h3>Weekly Review Checklist</h3>
<ol>
  <li>Review completed tasks from the past week</li>
  <li>Clear out inbox and organize loose ends</li>
  <li>Plan major goals for the upcoming week</li>
  <li>Schedule important meetings and deadlines</li>
  <li>Identify potential obstacles and solutions</li>
</ol>`,
    parentId: "2",
    isFolder: false,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
  },
  {
    id: "4",
    title: "Note-Taking Best Practices",
    content: `<h1>Effective Note-Taking</h1>

<h2>The Cornell Method</h2>
<p>Divide your note page into three sections:</p>
<ul>
  <li><strong>Notes:</strong> Main area for taking notes during lectures or reading</li>
  <li><strong>Cues:</strong> Left margin for questions and keywords</li>
  <li><strong>Summary:</strong> Bottom section for summarizing the main points</li>
</ul>

<h2>Digital Note-Taking Advantages</h2>
<ol>
  <li>Search functionality - find anything instantly</li>
  <li>Easy reorganization and editing</li>
  <li>Multimedia integration (images, links, tables)</li>
  <li>Backup and sync across devices</li>
  <li>Collaboration capabilities</li>
</ol>

<blockquote>
  Remember: The best note-taking system is the one you'll actually use consistently.
</blockquote>

<h3>Key Formatting Tips</h3>
<ul>
  <li>Use <strong>headings</strong> to create structure</li>
  <li>Apply <em>emphasis</em> to important concepts</li>
  <li>Create <strong>lists</strong> for sequential or grouped information</li>
  <li>Add <strong>tables</strong> for comparing data</li>
  <li>Include <strong>blockquotes</strong> for important references</li>
</ul>

<pre><code>// Example code snippet
function organizeNotes() {
  return "Perfect organization!";
}</code></pre>`,
    parentId: "2",
    isFolder: false,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
];
