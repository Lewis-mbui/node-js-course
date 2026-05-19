console.log('Before');

getUser(1, (user) => {
  console.log(user);
  getRepositories(user.githubUsername, (repos) => console.log(repos));
});

console.log('After');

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