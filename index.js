const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "posts.json");

const loadPosts = () => {
    try {
        const data = fs.readFileSync(filePath);
        return JSON.parse(data);
    } catch {
        return [];
    }
};

const savePosts = (posts) => {
    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
};

const addPost = (title, content) => {
    const posts = loadPosts();
    posts.push({ title, content });
    savePosts(posts);
    console.log("Post added!");
};

const viewPosts = () => {
    const posts = loadPosts();
    if (posts.length === 0) {
        console.log("No posts found.");
        return;
    }

    posts.forEach((post, index) => {
        console.log(`\nPost ${index + 1}`);
        console.log(`Title: ${post.title}`);
        console.log(`Content: ${post.content}`);
    });
};

const command = process.argv[2];

if (command === "add") {
    const title = process.argv[3];
    const content = process.argv[4];
    addPost(title, content);
} else if (command === "view") {
    viewPosts();
} else {
    console.log('Use: node index.js add "Title" "Content"');
    console.log("Use: node index.js view");
}