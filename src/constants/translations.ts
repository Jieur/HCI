export const translations = {
    en: {
        // Auth
        welcomeBack: "Welcome back",
        invalidCredentials: "Invalid credentials",
        usernameExists: "Username already exists",
        accountCreated: "Account created successfully!",
        loggedOut: "Logged out",
        createAccount: "Create an account",
        enterCredentials: "Enter your credentials to access your albums",
        enterEmail: "Enter your email below to create your account",
        signIn: "Sign In",
        signUp: "Sign Up",
        firstTime: "First time here?",
        alreadyHaveAccount: "Already have an account?",
        username: "Username",
        email: "Email",
        password: "Password",

        // Navigation
        backToFeed: "Back to Feed",
        profile: "Profile",
        logout: "Logout",
        appName: "Our Moments",

        // Profile
        createdAlbums: "Created Albums",
        joinedAlbums: "Joined Albums",
        editAlbum: "Edit Album",
        deleteAlbum: "Delete Album",
        leaveGroup: "Leave Group",
        saveChanges: "Save changes",
        name: "Name",
        key: "Key",
        photos: "photos",
        members: "members",
        createdBy: "Created by",
        noCreatedAlbums: "You haven't created any albums yet.",
        noJoinedAlbums: "You haven't joined any albums yet.",

        // Feed / Home
        albumOverview: "Album Overview",
        createAlbum: "Create Album",
        joinAlbum: "Join Album",
        allPhotos: "All Photos",
        saved: "Saved",
        liked: "Liked",
        uploadPhoto: "Upload Photo",
        noPhotos: "No photos yet",
        noSaved: "No saved photos yet",
        noLiked: "No liked photos yet",
        clickBookmark: "Click the bookmark icon to save photos",
        clickHeart: "Click the heart icon to like photos",
        uploadOrJoin: "Upload photos or join other albums",

        // Actions
        upload: "Upload",
        cancel: "Cancel",
        delete: "Delete",
        confirm: "Confirm",

        // Settings
        settings: "Settings",
        language: "Language",
        elderlyMode: "Elderly Mode",
        switchLanguage: "Switch to Chinese",
        toggleElderly: "Toggle Elderly Mode",
        saySomething: "Say something...",
        andMore: "and {count} more"
    },
    zh: {
        // Auth
        welcomeBack: "欢迎回来",
        invalidCredentials: "凭证无效",
        usernameExists: "用户名已存在",
        accountCreated: "账户创建成功！",
        loggedOut: "已退出登录",
        createAccount: "创建账户",
        enterCredentials: "输入您的凭证以访问相册",
        enterEmail: "输入您的邮箱以创建账户",
        signIn: "登录",
        signUp: "注册",
        firstTime: "第一次来这里？",
        alreadyHaveAccount: "已有账户？",
        username: "用户名",
        email: "邮箱",
        password: "密码",

        // Navigation
        backToFeed: "返回动态",
        profile: "个人空间",
        logout: "退出登录",
        appName: "我们的时刻",

        // Profile
        createdAlbums: "创建的相册",
        joinedAlbums: "加入的相册",
        editAlbum: "编辑相册",
        deleteAlbum: "删除相册",
        leaveGroup: "退出相册",
        saveChanges: "保存更改",
        name: "名称",
        key: "密钥",
        photos: "张照片",
        members: "位成员",
        createdBy: "创建者",
        noCreatedAlbums: "您还没有创建任何相册。",
        noJoinedAlbums: "您还没有加入任何相册。",

        // Feed / Home
        albumOverview: "相册概览",
        createAlbum: "创建相册",
        joinAlbum: "加入相册",
        allPhotos: "所有照片",
        saved: "收藏",
        liked: "喜欢",
        uploadPhoto: "上传照片",
        noPhotos: "该相册还没有照片",
        noSaved: "还没有收藏的照片",
        noLiked: "还没有点赞的照片",
        clickBookmark: "在照片上点击书签图标来收藏照片",
        clickHeart: "在照片上点击点赞图标来点赞照片",
        uploadOrJoin: "上传照片或加入其他相册",

        // Actions
        upload: "上传",
        cancel: "取消",
        delete: "删除",
        confirm: "确认",

        // Settings
        settings: "设置",
        language: "语言",
        elderlyMode: "适老模式",
        switchLanguage: "切换到英文",
        toggleElderly: "切换适老模式",
        saySomething: "说点什么...",
        andMore: "还有 {count} 人"
    }
};

export type Language = 'en' | 'zh';
export type TranslationKey = keyof typeof translations.en;
