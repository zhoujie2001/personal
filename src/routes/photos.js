const express = require('express');
const router = express.Router();
const photoController = require('../controllers/photoController');
const { auth } = require('../middleware/auth');

router.use(auth);

router.get('/', photoController.getAll);
router.post('/', photoController.upload);
router.delete('/:id', photoController.delete);

module.exports = router;
