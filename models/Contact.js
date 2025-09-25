import mongoose from 'mongoose';

const ContactSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  mobile1: {
    type: String,
    required: true
  },
  mobile2: {
    type: String,
    default: ''
  },
  mobile3: {
    type: String,
    default: ''
  },
  mobile4: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    maxlength: 150,
    default: ''
  },
  gpsX: {
    type: Number,
    default: null
  },
  gpsY: {
    type: Number,
    default: null
  },
  mapLink: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.models.Contact || mongoose.model('Contact', ContactSchema);