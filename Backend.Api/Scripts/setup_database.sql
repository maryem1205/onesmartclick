-- Script de configuration pour MySQL Workbench
-- Base de données: oneclicksmart

CREATE DATABASE IF NOT EXISTS oneclicksmart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE oneclicksmart;

-- Table Users
CREATE TABLE IF NOT EXISTS Users (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Email VARCHAR(255) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    FirstName VARCHAR(100),
    LastName VARCHAR(100),
    Phone VARCHAR(50) NULL,
    Location VARCHAR(255) NULL,
    AvatarUrl LONGTEXT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table SocialAccounts
CREATE TABLE IF NOT EXISTS SocialAccounts (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    UserId INT NOT NULL,
    Platform VARCHAR(50) NOT NULL, -- 'Facebook', 'Twitter', 'Instagram', 'YouTube'
    AccountIdentifier VARCHAR(255) NOT NULL, -- Username ou ID du compte
    AccessToken TEXT,
    RefreshToken TEXT,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE
);

-- Table ContentPosts
CREATE TABLE IF NOT EXISTS ContentPosts (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    UserId INT NOT NULL,
    SocialAccountId INT NOT NULL,
    TextContent TEXT,
    MediaUrls JSON, -- Stocke les URLs des images/vidéos
    ScheduledDate DATETIME,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    Status ENUM('Draft', 'Scheduled', 'Published', 'Failed') DEFAULT 'Draft',
    FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    FOREIGN KEY (SocialAccountId) REFERENCES SocialAccounts(Id) ON DELETE CASCADE
);

-- Table PostAnalytics
CREATE TABLE IF NOT EXISTS PostAnalytics (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    ContentPostId INT NOT NULL,
    Platform VARCHAR(50) NOT NULL,
    Likes INT DEFAULT 0,
    Comments INT DEFAULT 0,
    Shares INT DEFAULT 0,
    Views INT DEFAULT 0,
    EngagementRate DECIMAL(5,2) DEFAULT 0.00,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ContentPostId) REFERENCES ContentPosts(Id) ON DELETE CASCADE
);

-- Table SubscriptionPlans
CREATE TABLE IF NOT EXISTS SubscriptionPlans (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Price DECIMAL(10,2) NOT NULL,
    Features JSON, -- Stocke les fonctionnalités incluses
    MaxPostsPerMonth INT DEFAULT 0,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table UserSubscriptions
CREATE TABLE IF NOT EXISTS UserSubscriptions (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    UserId INT NOT NULL,
    PlanId INT NOT NULL,
    StartDate DATETIME NOT NULL,
    EndDate DATETIME,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    FOREIGN KEY (PlanId) REFERENCES SubscriptionPlans(Id) ON DELETE CASCADE
);

-- Insérer des données de test
INSERT INTO Users (Email, PasswordHash, FirstName, LastName) VALUES 
('test@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6ukx.LrUp', 'Test', 'User')
ON DUPLICATE KEY UPDATE Email = Email;

INSERT INTO SocialAccounts (UserId, Platform, AccountIdentifier, IsActive) VALUES 
(1, 'Instagram', 'test_user', TRUE),
(1, 'Facebook', 'test_user', TRUE),
(1, 'Twitter', 'test_user', TRUE),
(1, 'YouTube', 'test_user', TRUE)
ON DUPLICATE KEY UPDATE Platform = Platform;

INSERT INTO SubscriptionPlans (Name, Price, Features, MaxPostsPerMonth) VALUES 
('Free', 0.00, '{"posts": 10, "analytics": false, "scheduling": false}', 10),
('Pro', 29.99, '{"posts": "unlimited", "analytics": true, "scheduling": true}', 999999),
('Enterprise', 99.99, '{"posts": "unlimited", "analytics": true, "scheduling": true, "priority_support": true}', 999999)
ON DUPLICATE KEY UPDATE Name = Name;

-- Index pour optimiser les performances
CREATE INDEX idx_content_posts_user ON ContentPosts(UserId);
CREATE INDEX idx_content_posts_social ON ContentPosts(SocialAccountId);
CREATE INDEX idx_content_posts_status ON ContentPosts(Status);
CREATE INDEX idx_social_accounts_user ON SocialAccounts(UserId);
CREATE INDEX idx_analytics_post ON PostAnalytics(ContentPostId);
