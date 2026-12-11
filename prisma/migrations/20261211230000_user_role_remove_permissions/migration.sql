-- DropForeignKey
ALTER TABLE `_permissiontopermissiongroup` DROP FOREIGN KEY `_PermissionToPermissionGroup_A_fkey`;

-- DropForeignKey
ALTER TABLE `_permissiontopermissiongroup` DROP FOREIGN KEY `_PermissionToPermissionGroup_B_fkey`;

-- DropForeignKey
ALTER TABLE `user` DROP FOREIGN KEY `User_groupId_fkey`;

-- DropIndex
DROP INDEX `User_groupId_fkey` ON `user`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `groupId`,
    ADD COLUMN `role` INTEGER NOT NULL DEFAULT 2;

-- DropTable
DROP TABLE `_permissiontopermissiongroup`;

-- DropTable
DROP TABLE `permission`;

-- DropTable
DROP TABLE `permissiongroup`;

