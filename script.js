// Function to save the journal entry to local storage
function saveJournalEntry() {
  const journalEntry = document.getElementById('journal-entry').value;
  localStorage.setItem('soulscapeJournal', journalEntry);
  
  const statusMessage = document.getElementById('save-status');
  statusMessage.textContent = 'Entry saved successfully!';
  
  // Clear the message after a few seconds
  setTimeout(() => {
    statusMessage.textContent = '';
  }, 3000);
}

// Function to load the saved journal entry when the page loads
window.onload = function() {
  const savedEntry = localStorage.getItem('soulscapeJournal');
  if (savedEntry) {
    document.getElementById('journal-entry').value = savedEntry;
  }
};