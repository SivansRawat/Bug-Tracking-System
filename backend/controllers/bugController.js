const { validationResult } = require('express-validator');
const Bug = require('../models/Bug');
const User = require('../models/User');

const createBug = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, severity } = req.body;

    const bug = new Bug({
      title,
      description,
      severity,
      reporter: req.user._id
    });

    await bug.save();
    await bug.populate('reporter', 'username email role');

    res.status(201).json({
      message: 'Bug reported successfully',
      bug
    });
  } catch (error) {
    console.error('Create bug error:', error);
    res.status(500).json({ message: 'Server error while creating bug' });
  }
};

const getBugs = async (req, res) => {
  try {
    const {
      status,
      severity,
      search,
      page = 1,
      limit = 10
    } = req.query;

    let query = {};

    if (req.user.role === 'reporter') {
      query.reporter = req.user._id;
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (severity && severity !== 'all') {
      query.severity = severity;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const bugs = await Bug.find(query)
      .populate('reporter', 'username email role')
      .populate('assignedTo', 'username email role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Bug.countDocuments(query);

    res.json({
      bugs,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total
      }
    });
  } catch (error) {
    console.error('Get bugs error:', error);
    res.status(500).json({ message: 'Server error while fetching bugs' });
  }
};

const getBug = async (req, res) => {
  try {
    const { id } = req.params;

    let query = { _id: id };

    if (req.user.role === 'reporter') {
      query.reporter = req.user._id;
    }

    const bug = await Bug.findOne(query)
      .populate('reporter', 'username email role')
      .populate('assignedTo', 'username email role');

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    res.json(bug);
  } catch (error) {
    console.error('Get bug error:', error);
    res.status(500).json({ message: 'Server error while fetching bug' });
  }
};

const updateBug = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updates = req.body;

    let query = { _id: id };

    if (req.user.role === 'reporter') {
      query.reporter = req.user._id;
      const allowedUpdates = ['status'];
      const updateKeys = Object.keys(updates);
      const isValidUpdate = updateKeys.every(key => allowedUpdates.includes(key));

      if (!isValidUpdate) {
        return res.status(400).json({
          message: 'Reporters can only update bug status'
        });
      }
    }

    const bug = await Bug.findOneAndUpdate(
      query,
      updates,
      { new: true, runValidators: true }
    ).populate('reporter', 'username email role')
     .populate('assignedTo', 'username email role');

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found or access denied' });
    }

    res.json({
      message: 'Bug updated successfully',
      bug
    });
  } catch (error) {
    console.error('Update bug error:', error);
    res.status(500).json({ message: 'Server error while updating bug' });
  }
};

const deleteBug = async (req, res) => {
  try {
    const { id } = req.params;

    const bug = await Bug.findByIdAndDelete(id);

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    res.json({ message: 'Bug deleted successfully' });
  } catch (error) {
    console.error('Delete bug error:', error);
    res.status(500).json({ message: 'Server error while deleting bug' });
  }
};

const getBugStats = async (req, res) => {
  try {
    let matchQuery = {};

    if (req.user.role === 'reporter') {
      matchQuery.reporter = req.user._id;
    }

    const stats = await Bug.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          open: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Open'] }, 1, 0]
            }
          },
          inProgress: {
            $sum: {
              $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0]
            }
          },
          closed: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Closed'] }, 1, 0]
            }
          },
          high: {
            $sum: {
              $cond: [{ $eq: ['$severity', 'High'] }, 1, 0]
            }
          },
          medium: {
            $sum: {
              $cond: [{ $eq: ['$severity', 'Medium'] }, 1, 0]
            }
          },
          low: {
            $sum: {
              $cond: [{ $eq: ['$severity', 'Low'] }, 1, 0]
            }
          }
        }
      }
    ]);

    const result = stats[0] || {
      total: 0, open: 0, inProgress: 0, closed: 0,
      high: 0, medium: 0, low: 0
    };

    res.json(result);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error while fetching statistics' });
  }
};

module.exports = {
  createBug,
  getBugs,
  getBug,
  updateBug,
  deleteBug,
  getBugStats
};