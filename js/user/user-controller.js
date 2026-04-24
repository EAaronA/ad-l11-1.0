class UserController {

  constructor() {
    this.users = [];
  }

  add(user) {
    this.users.push(user);
  }

  remove(user) {
    const index = this.users.indexOf(user);

    if (index !== -1) {
      this.users.splice(index, 1);
    }
  }

  getUsers() {
    return this.users;
  }
}

module.exports = UserController;