import conf from '../conf/conf.js'; 
import { Client, ID, Databases, Storage, Query, Permission, Role } from "appwrite"; // Make sure to import Permission and Role

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage, status, userId}) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            )
        } catch (error) {
            console.log("Appwrite service :: createPost :: error ", error);
        }
    }

    async updatePost(slug, {title, content, featuredImage, status}) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status
                }
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
        }
    }

    async deletePost(slug) { // Changed from {slug} to slug
    try {
        await this.databases.deleteDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug // Now 'slug' will correctly be the post ID string
        );
        return true;
    } catch (error) {
        console.log("Appwrite service :: deletePost :: error ", error);
        return false;
    }
}

    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch {
            console.log("Appwrite service :: getPost :: error ", error)
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries
            )
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error)
            return false
        }
    }

    // file upload service
   // src/appwrite/config.js



// ... (rest of your file)

// file upload service
async uploadFile(file) {
    try {
        return await this.bucket.createFile(
            conf.appwriteBucketId,
            ID.unique(),
            file,
            [Permission.read(Role.any())] // <-- This is the line that fixes it!
        )
    } catch (error) {
        console.log("Appwrite service :: uploadFile :: error ", error)
        return false
    }
}

// ... (rest of your file)

    async deleteFile(fileId) {
        try {
            return await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error ", error)
            return false
        }
    }

   // In src/appwrite/config.js

// ... inside the Service class

    getFilePreview(fileId) {
        // This manually constructs the public URL, bypassing the SDK's
        // method that is being blocked by the free tier plan.
        return `${conf.appwriteUrl}/storage/buckets/${conf.appwriteBucketId}/files/${fileId}/view?project=${conf.appwriteProjectId}`;
    }

// ... rest of the file
}


const service = new Service()
export default service