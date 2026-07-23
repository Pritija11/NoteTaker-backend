import Note from "../Model/noteModel.js";

// GET all notes
export const getNotes = async (req, res) => {
  const userId = req.user?.id || req.user?._id || req.headers["x-user-id"];
  const filter = userId ? { userId } : {};
  const notes = await Note.find(filter);
  res.json(notes);
};

// CREATE note
export const createNote = async (req, res) => {
  const note = new Note({
    title: req.body.title,
    body: req.body.body,
    category: req.body.category,
    userId: req.body.userId || req.user?.id || req.user?._id || null,
  });

  await note.save();

  res.json(note);
};

// DELETE note
export const deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);

  res.json({
    message: "Note deleted",
  });
};

// UPDATE note
export const updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    {
      title: req.body.title,
      body: req.body.body,
      category: req.body.category,
      updatedAt: Date.now(),
    },
    { new: true }
  );

  res.json(note);
};