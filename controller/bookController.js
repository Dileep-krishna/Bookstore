
const users = require("../model/userModel");

const books = require("../model/bookModel");

exports.addBookController = async (req, res) => {
  console.log("=== Inside Add book controller ===");

  console.log("req.body:", req.body);
  console.log("req.files:", req.files);
  console.log("req.user:", req.user);
  console.log("Incoming req.body keys:", Object.keys(req.body));

  // Destructure after logging full req.body so you can see actual incoming keys
  const {
    title,
    author,
    noOfPages,
    price,
    dPrice,
    abstract,
    publisher,
    language,
    isbn,
    category,
  } = req.body;

  // Extract userMail from req.user (your JWT middleware sets this)
  const userMail = req.user?.userMail;
  console.log("Extracted userMail from req.user:", userMail);

  console.log("Destructured fields:", {
    title,
    author,
    noOfPages,
    price,
    dPrice,
    abstract,
    publisher,
    language,
    isbn,
    category,
  });

  // Basic validation for required fields including trimming strings to avoid empty strings with spaces
  if (
    !title?.trim() ||
    !author?.trim() ||
    !isbn?.trim() ||
    !price?.toString().trim() ||
    !dPrice?.toString().trim() ||
    !noOfPages?.toString().trim() ||
    !abstract?.trim() ||
    !publisher?.trim() ||
    !language?.trim() ||
    !category?.trim() ||
    !userMail?.trim()
  ) {
    console.error("Validation failed: One or more required fields are missing or empty");
    return res.status(400).json("All required fields must be filled");
  }

  // Convert numbers safely and log conversion results
  const noOfPagesNum = Number(noOfPages);
  const priceNum = Number(price);
  const dPriceNum = Number(dPrice);
  console.log({
    noOfPagesNum,
    priceNum,
    dPriceNum,
  });

  if (isNaN(noOfPagesNum) || noOfPagesNum < 1) {
    console.error("Validation failed: noOfPages is not a positive number");
    return res.status(400).json("Number of pages must be a positive number");
  }

  if (isNaN(priceNum) || priceNum < 0) {
    console.error("Validation failed: price is not zero or positive");
    return res.status(400).json("Price must be zero or positive");
  }

  if (isNaN(dPriceNum) || dPriceNum < 0) {
    console.error("Validation failed: dPrice is not zero or positive");
    return res.status(400).json("Discount price must be zero or positive");
  }

  if (dPriceNum > priceNum) {
    console.error("Validation failed: dPrice is greater than price");
    return res.status(400).json("Discount price cannot be greater than original price");
  }

  try {
    console.log("Checking for existing book with ISBN:", isbn);
    const existingBook = await books.findOne({ isbn });
    if (existingBook) {
      console.error("Duplicate ISBN found:", isbn);
      return res.status(409).json("Book with this ISBN already exists");
    }

    // Extract uploaded image filenames
    const uploadImages = req.files ? req.files.map((file) => file.filename) : [];
    console.log("Processed uploadImages filenames:", uploadImages);

    const imgUrl = uploadImages.length > 0 ? uploadImages[0] : null;
    console.log("Using imgUrl for main book image:", imgUrl);

    if (!imgUrl) {
      console.error("Validation failed: main book image (imgUrl) is missing");
      return res.status(400).json("Main book image is required");
    }

    // Create new book object
    const newBook = new books({
      title: title.trim(),
      author: author.trim(),
      noOfPages: noOfPagesNum,
      imgUrl,
      price: priceNum,
      dPrice: dPriceNum,
      abstract: abstract.trim(),
      publisher: publisher.trim(),
      language: language.trim(),
      isbn: isbn.trim(),
      category: category.trim(),
      uploadImages,
      userMail: userMail.trim(),
    });

    console.log("Saving new book to DB:", newBook);

    await newBook.save();

    console.log("Book saved successfully");
    res.status(201).json(newBook);
  } catch (error) {
    console.error("Server error while adding book:", error);
    res.status(500).json("Server error while adding book");
  }
};


// ================= HOME BOOKS =================
exports.getHomeBookController = async (req, res) => {
  console.log("Inside Home book controller");

  try {
    const homeBooks = await books
      .find({ status: "approved" })   // show only approved books
      .sort({ createdAt: -1 })
      .limit(4);

    res.status(200).json(homeBooks);
  } catch (error) {
    console.error(error);
    res.status(500).json("Failed to fetch home books");
  }
};


// get all books - userside
exports.getAllBooksController = async (req, res) => {
  console.log("inside all book controller");

  const searchKey = req.query.search;
  const userMail = req.payload;

  const query = {
    title: { $regex: searchKey, $options: "i" },
    userMail: { $ne: userMail },
  };
  try {
    const allBooks = await books.find(query);
    res.status(200).json(allBooks);
  } catch (error) {
    res.status(500).json(error);
  }
};

// get a book controller
exports.getABookController = async (req, res) => {
  console.log("Inside get a book controller");

  const { id } = req.params;
  console.log(id);

  try {
    const book = await books.findById({ _id: id });
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Book Status
exports.getUserBooksController = async (req, res) => {
  console.log("Inside getUserBooks controller");

  const userMail = req.payload;

  try {
    const userBooks = await books.find({ userMail });
    res.status(200).json(userBooks);
  } catch (error) {
    res.status(500).json(error);
  }
};

// delete a user added book
exports.deleteUserAddedBookController = async (req, res) => {
  console.log("Inside Delete a book controller");
  const { id } = req.params;

  try {
    await books.findByIdAndDelete({ _id: id });
    res.status(200).json("Book deleted successfully");
  } catch (error) {
    res.status(500).json(error);
  }
};

// user brought book controller
exports.getUserBroughtBookController = async (req, res) => {
  console.log("Inside user brought controller");
  const userMail = req.payload;
  try {
    const broughtBook = await books.find({ boughtBy: userMail });
    res.status(200).json(broughtBook);
  } catch (error) {
    res.status(500).json(error);
  }
};

// update user profile
exports.updateUserProfileController = async (req, res) => {
  console.log("Inside updateUserProfileController");

  const { username, password, bio, role, profile } = req.body

  const updateProfile = req.file ? req.file.filename : profile;

  const email = req.payload;

  try {
    const updateUser = await users.findOneAndUpdate({ email }, { username, password, bio, role, profile: updateProfile, email }, { new: true })
    res.status(200).json(updateUser)
  } catch (error) {
    res.status(500).json(error);
  }
};

// ......................admin.......................

// get all books in admin
exports.getAllBooksAdminController = async (req, res) => {
  console.log("Inside getAllBooksAdminController");

  try {
    const allBooks = await books.find()
    res.status(200).json(allBooks)
  } catch (error) {
    res.status(500).json(error);
  }
};

// update book status
exports.updateBookStatusAdminController = async (req, res) => {
  console.log("Inside updateBookStatusAdminController");

  const { id } = req.params

  const updateData = { status: "approved" }

  try {
    const approvedBook = await books.findByIdAndUpdate({ _id: id }, updateData, { new: true })
    res.status(200).json(approvedBook)
  } catch (error) {
    res.status(500).json(error);
  }
}


