module.exports.homelist = (req, res) => {
  res.render('index', {
    title: 'Home',
    pageHeader: {
      title: 'Music Hub',
      strapline: 'Never miss a beat — discover music events near you and worldwide.'
    }
  });
};
module.exports.signin = (req, res) => {
  res.render('signin', { title: 'Sign In' });
};
module.exports.signup = (req, res) => {
  res.render('signup', { title: 'Sign Up' });
};
module.exports.user = (req, res) => {
  res.render('profile', {
    title: 'User Profile',
    pageHeader: { title: 'User Profile' },
    user: {
      name: 'Karthik Reddy',
      email: '23eg107c60@anurag.edu.in',
      events: [
        { name: 'Concert at Central Park', date: '2023-10-15', location: 'New York' },
        { name: 'Jazz Night', date: '2023-11-05', location: 'Los Angeles' }
      ]
    }
  });
};

