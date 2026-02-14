class User {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.status = data.status || 'ACTIVE';
  }

  ensureValid() {
    if (!this.name || !this.email) {
      throw { status: 400, message: 'Invalid user data' };
    }
  }

  toPersistence() {
    return {
      name: this.name,
      email: this.email,
      status: this.status
    };
  }
}

module.exports = User;
