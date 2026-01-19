import {
    getTranslations,
    loadFallbackTranslation
} from "./shared-G3BTTLLL.js";
import "./shared-O2PRP3GE.js";
import "./shared-MD6W23H5.js";
var COMMENTS = [{
        avatarPath: "./assets/images/woman/f_1.webp",
        name: "Zanele Dlamini",
        time: "14:05",
        content: "comment_92",
        likes: "12"
    },
    {
        avatarPath: "./assets/images/woman/f_2.webp",
        name: "Aya Okafor",
        time: "13:20",
        content: "comment_45",
        likes: "26"
    },
    {
        avatarPath: "./assets/images/man/m_1.webp",
        name: "Dmitry Volkov",
        time: "13:24",
        content: "comment_26",
        likes: "55"
    },
    {
        avatarPath: "./assets/images/man/m_2.webp",
        name: "Leo Okonkwo",
        time: "13:13",
        content: "comment_89",
        likes: "58"
    },
    {
        avatarPath: "./assets/images/man/m_3.webp",
        name: "Ahmed Bouazizi",
        time: "13:41",
        content: "comment_8",
        likes: "24"
    },
    {
        avatarPath: "./assets/images/woman/f_3.webp",
        name: "Meera Iyer",
        time: "14:08",
        content: "comment_57",
        likes: "16"
    },
    {
        avatarPath: "./assets/images/woman/f_4.webp",
        name: "Eunji Park",
        time: "14:19",
        content: "comment_2",
        likes: "88"
    },
    {
        avatarPath: "./assets/images/man/m_4.webp",
        name: "Tenzin Norbu",
        time: "13:03",
        content: "comment_4",
        likes: "73"
    },
    {
        avatarPath: "./assets/images/man/m_5.webp",
        name: "Ivan Petrov",
        time: "13:54",
        content: "comment_82",
        likes: "31"
    },
    {
        avatarPath: "./assets/images/woman/f_5.webp",
        name: "Aisha Khan",
        time: "13:12",
        content: "comment_63",
        likes: "33"
    },
    {
        avatarPath: "./assets/images/woman/f_6.webp",
        name: "Petra Novak",
        time: "12:51",
        content: "comment_20",
        likes: "8"
    },
    {
        avatarPath: "./assets/images/woman/f_7.webp",
        name: "Shanice Williams",
        time: "13:28",
        content: "comment_22",
        likes: "47"
    },
    {
        avatarPath: "./assets/images/man/m_6.webp",
        name: "Omar Al-Zahrani",
        time: "13:08",
        content: "comment_72",
        likes: "65"
    }
];
var COMMENTS_SELECTORS = {
    template: "#comment",
    container: ".comments__body",
    avatar: ".avatar",
    username: ".username",
    hoursAgo: ".time__ago",
    content: ".comment__text",
    likes: ".like__count",
    submitComment: ".submit__btn",
    commentForm: ".comment__form"
};
var generateComments = async () => {
    const translations = await getTranslations(loadFallbackTranslation);
    const commentTemplate = document.querySelector(COMMENTS_SELECTORS.template);
    const commentContainer = document.querySelector(COMMENTS_SELECTORS.container);
    COMMENTS.forEach((comment) => {
        const commentTemplateClone = document.importNode(commentTemplate.content, true);
        const avatar = commentTemplateClone.querySelector(COMMENTS_SELECTORS.avatar);
        const username = commentTemplateClone.querySelector(
            COMMENTS_SELECTORS.username
        );
        const hoursAgo = commentTemplateClone.querySelector(
            COMMENTS_SELECTORS.hoursAgo
        );
        const content = commentTemplateClone.querySelector(
            COMMENTS_SELECTORS.content
        );
        const likes = commentTemplateClone.querySelector(COMMENTS_SELECTORS.likes);
        avatar.src = comment.avatarPath;
        username.textContent = comment.name;
        hoursAgo.textContent = comment.time;
        content.textContent = translations[comment.content];
        likes.textContent = `${translations.like}`;
        commentContainer == null ? void 0 : commentContainer.appendChild(commentTemplateClone);
    });
};
generateComments();