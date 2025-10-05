const express = require('express');
const router = express.Router();
const genreController = require('../controllers/genreController');
const auth = require('../middleware/auth'); // proteger POST/PUT/DELETE

router.get('/', genreController.list);
router.get('/:id', genreController.get);
router.post('/', auth.verifyAdmin, genreController.create);
router.put('/:id', auth.verifyAdmin, genreController.update);
router.delete('/:id', auth.verifyAdmin, genreController.remove);

module.exports = router;