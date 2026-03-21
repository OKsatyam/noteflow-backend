import Page from "../models/page.model";
import Folder from "../models/folder.model";

export const cleanupTrash = async () => {
  try {
    const fifteenDaysAgo = new Date();
    fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);

    console.log(`[Cleanup] Running trash cleanup. Deleting items older than: ${fifteenDaysAgo.toISOString()}`);

    // Permanently delete pages in trash older than 15 days
    const deletedPages = await Page.deleteMany({
      isDeleted: true,
      deletedAt: { $lte: fifteenDaysAgo },
    });

    // Permanently delete folders in trash older than 15 days
    const deletedFolders = await Folder.deleteMany({
      isDeleted: true,
      deletedAt: { $lte: fifteenDaysAgo },
    });

    console.log(
      `[Cleanup] Done. Deleted ${deletedPages.deletedCount} pages and ${deletedFolders.deletedCount} folders permanently.`
    );
  } catch (error) {
    console.error("[Cleanup] Error during trash cleanup:", error);
  }
};