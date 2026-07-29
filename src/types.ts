export type UserRole = 'admin' | 'colecionador';

export type UserStatus = 'active' | 'blocked';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: UserStatus;
  memberSince: string;
  totalArtworks: number;
  totalTrades: number;
  location?: string;
  bio?: string;
}

export type ArtworkStatus = 'approved' | 'pending' | 'sold' | 'traded' | 'rejected';
export type ListingType = 'sale' | 'trade' | 'both';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  technique: string;
  style: string;
  dimensions: string;
  year: number;
  price: number;
  type: ListingType;
  imageUrl: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  status: ArtworkStatus;
  featured: boolean;
  description: string;
  createdAt: string;
  certificateId: string;
}

export interface TradeProposal {
  id: string;
  artworkOfferedId: string;
  artworkOfferedTitle: string;
  artworkOfferedImage: string;
  artworkTargetId: string;
  artworkTargetTitle: string;
  artworkTargetImage: string;
  proposerId: string;
  proposerName: string;
  proposerAvatar: string;
  receiverId: string;
  receiverName: string;
  cashDifference: number; // positive: proposer pays extra, negative: proposer asks cash
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  message: string;
}

export interface Transaction {
  id: string;
  type: 'purchase' | 'trade';
  artworkTitle: string;
  artworkImage: string;
  buyerName: string;
  sellerName: string;
  amount: number;
  date: string;
  status: 'completed' | 'processing';
}

export type MainView = 'landing' | 'login' | 'collector' | 'admin';
export type CollectorTab = 'marketplace' | 'my_listings' | 'my_collection' | 'trade_proposals';
export type AdminTab = 'dashboard' | 'users' | 'listings' | 'roles' | 'settings';
