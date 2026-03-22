const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');
const { auth } = require('../middleware/auth');

router.use(auth);

router.get('/', musicController.getAll);
router.post('/', musicController.upload);
router.get('/:id/stream', musicController.stream);
router.delete('/:id', musicController.delete);

module.exports = router;
