console.log('Before');

getUser(1, getRepositories);

console.log('After');

function getRepositories(user) {
  getRepositories(user.githubUsername, getCommits);
}

function getCommits(repos) {
  getCommits(repos[0], displayCommits)
}

function displayCommits(commits) {
  console.log(commits);
}

function getUser(id, callback) {
  setTimeout(() => {
    console.log('Reading a user from a database...');
    callback({id: id, githubUsername: 'lewis'});
  })
}

function getRepositories(username, callback) {
  setTimeout(() => {
    console.log('Getting repositiories for ' + username);
    callback(['repo1', 'repo2', 'repo3']);
  }, 2000)
}

function getCommits(repo, callback) {
  setTimeout(() => {
    console.log('Getting commits for repo ', repo);
    callback(['commit1', 'commit2', 'commit3']);
  })
}