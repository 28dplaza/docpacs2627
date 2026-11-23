const express = require('express')
const router = express.Router();
router.get('/session-test', (req, res) => {
    if (req.session.visits) {
        req.session.visits++;
    } else {
        req.session.visits = 1;
    }
    res.status(200).render('sessionTest', { visits: req.session.visits });
});
router.post('/session-test/reset', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Error destroying session:', err);
            return res.status(500).send('Error resetting session');
        }
        res.redirect('/session-test');
    });
});
module.exports = router;