module.exports.festivals = (req, res) => {
  res.render('festivals', { title: 'Musical Festival Nights' });
};
module.exports.addReview = (req, res) => {
  res.render('festival-reviews-form', { title: 'Add Review' });
};
