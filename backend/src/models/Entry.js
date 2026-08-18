const mongoose = require('mongoose');
const {
  VALID_SOURCE_TYPES,
  VALID_ENTRY_STATUSES,
  REGION_NODE_ID_REGEX,
  deriveCountryCode,
  derivePhase,
  isValidCategoryNodeId
} = require('../config/constants');

const entrySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Entry title is required'],
      trim: true,
      maxlength: [300, 'Title cannot exceed 300 characters']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    transcript: {
      type: String,
      default: null,
      trim: true
    },
    categoryNodeId: {
      type: String,
      required: [true, 'categoryNodeId is required'],
      trim: true,
      uppercase: true,
      validate: {
        validator: function (v) {
          return isValidCategoryNodeId(v);
        },
        message: (props) => `${props.value} is not a recognized categoryNodeId (e.g. CAT-TRADMED, CAT-TRADCULT, CAT-FOLKLORE, CAT-HISTORY)`
      }
    },
    regionNodeId: {
      type: String,
      required: [true, 'regionNodeId is required'],
      trim: true,
      uppercase: true,
      validate: {
        validator: function (v) {
          return REGION_NODE_ID_REGEX.test(v);
        },
        message: (props) => `${props.value} must follow the format '{countryCode}-{stateCode}' (e.g., IN-KA, IN-TN, IN-KL)`
      }
    },
    countryCode: {
      type: String,
      trim: true,
      uppercase: true,
      default: function () {
        return deriveCountryCode(this.regionNodeId);
      }
    },
    phase: {
      type: Number,
      enum: [1, 2],
      default: function () {
        return derivePhase(this.categoryNodeId);
      }
    },
    sourceType: {
      type: String,
      enum: {
        values: VALID_SOURCE_TYPES,
        message: '{VALUE} is not a valid sourceType (must be voice, text, or file)'
      },
      required: [true, 'sourceType is required']
    },
    language: {
      type: String,
      required: [true, 'Language is required'],
      trim: true,
      lowercase: true,
      default: 'en'
    },
    contributorName: {
      type: String,
      required: [true, 'Contributor name is required'],
      trim: true
    },
    contributorContact: {
      type: String,
      trim: true,
      default: ''
    },
    mediaUrl: {
      type: String,
      default: null,
      trim: true
    },
    rawFileUrl: {
      type: String,
      default: null,
      trim: true
    },
    status: {
      type: String,
      enum: {
        values: VALID_ENTRY_STATUSES,
        message: '{VALUE} is not a valid status (pending, approved, rejected)'
      },
      default: 'pending'
    },
    rejectionReason: {
      type: String,
      trim: true,
      default: ''
    },
    dateCollected: {
      type: Date,
      default: Date.now
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      }
    },
    toObject: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      }
    }
  }
);

// Pre-save hook to ensure countryCode and phase are automatically in sync with node IDs
entrySchema.pre('save', function (next) {
  if (this.isModified('regionNodeId') || !this.countryCode) {
    this.countryCode = deriveCountryCode(this.regionNodeId);
  }
  if (this.isModified('categoryNodeId') || !this.phase) {
    this.phase = derivePhase(this.categoryNodeId);
  }
  next();
});

// Pre-update hooks to ensure countryCode and phase update during update queries
entrySchema.pre(['updateOne', 'findOneAndUpdate'], function (next) {
  const update = this.getUpdate();
  if (update) {
    if (update.regionNodeId) {
      update.countryCode = deriveCountryCode(update.regionNodeId);
    }
    if (update.categoryNodeId) {
      update.phase = derivePhase(update.categoryNodeId);
    }
  }
  next();
});

// Indexes for fast retrieval
entrySchema.index({ status: 1, phase: 1, regionNodeId: 1 });
entrySchema.index({ status: 1, phase: 1, categoryNodeId: 1 });
entrySchema.index({ status: 1, countryCode: 1 });
entrySchema.index({ dateCollected: -1 });

// Full-text search index
entrySchema.index(
  {
    title: 'text',
    description: 'text',
    transcript: 'text'
  },
  {
    weights: {
      title: 10,
      description: 5,
      transcript: 3
    },
    name: 'EntryTextIndex'
  }
);

const Entry = mongoose.model('Entry', entrySchema);

module.exports = Entry;
