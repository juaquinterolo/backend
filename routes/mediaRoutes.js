const express = require('express');
const router = express.Router();
const controller = require('../controllers/mediaController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', auth.verifyAdmin, upload.single('image'), controller.create);
router.put('/:id', auth.verifyAdmin, upload.single('image'), controller.update);
router.delete('/:id', auth.verifyAdmin, controller.remove);

module.exports = router;
