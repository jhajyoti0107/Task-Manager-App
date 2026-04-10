/**
 * Validation middleware for task creation.
 * Ensures `title` is present, a string, and not empty.
 */
const validateCreate = (req, res, next) => {
  const { title } = req.body;

  if (title === undefined || title === null) {
    return res.status(400).json({ success: false, error: 'Field "title" is required' });
  }

  if (typeof title !== 'string') {
    return res.status(400).json({ success: false, error: 'Field "title" must be a string' });
  }

  if (title.trim().length === 0) {
    return res.status(400).json({ success: false, error: 'Field "title" cannot be empty' });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ success: false, error: 'Field "title" cannot exceed 200 characters' });
  }

  next();
};

/**
 * Validation middleware for task update.
 * At least one of `completed` or `title` must be provided.
 */
const validateUpdate = (req, res, next) => {
  const { completed, title } = req.body;

  if (completed === undefined && title === undefined) {
    return res.status(400).json({
      success: false,
      error: 'At least one of "completed" or "title" must be provided',
    });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ success: false, error: 'Field "completed" must be a boolean' });
  }

  if (title !== undefined) {
    if (typeof title !== 'string') {
      return res.status(400).json({ success: false, error: 'Field "title" must be a string' });
    }
    if (title.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Field "title" cannot be empty' });
    }
    if (title.trim().length > 200) {
      return res.status(400).json({ success: false, error: 'Field "title" cannot exceed 200 characters' });
    }
  }

  next();
};

module.exports = { validateCreate, validateUpdate };
