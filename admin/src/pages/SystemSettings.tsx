import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Users, 
  Shield, 
  Bell, 
  Database, 
  Globe, 
  Lock, 
  Key, 
  Eye, 
  EyeOff, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  AlertCircle,
  Save,
  RefreshCw,
  UserPlus,
  UserCheck,
  UserX,
  ChevronDown,
  ChevronRight,
  FileText,
  Mail,
  Smartphone,
  Monitor,
  Server,
  Wifi,
  HardDrive,
  Cpu,
  Zap,
  Activity,
  BarChart3,
  TrendingUp,
  Calendar,
  Clock,
  MapPin,
  Building,
  Briefcase,
  Award,
  BookOpen,
  HelpCircle,
  MessageSquare,
  Phone,
  Camera,
  Fingerprint,
  IdCard,
  CreditCard,
  DollarSign,
  Package,
  Truck,
  Factory,
  Cog,
  Sliders,
  ToggleLeft,
  ToggleRight,
  CheckSquare,
  Square,
  List,
  Grid,
  Layout,
  Columns,
  Maximize2,
  Minimize2,
  Fullscreen,
  Volume2,
  VolumeX,
  WifiOff,
  Signal,
  Battery,
  BatteryLow,
  BatteryFull,
  Power,
  PowerOff,
  Download,
  Upload,
  Cloud,
  CloudRain,
  CloudSnow,
  Sun,
  Moon,
  Star,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Link,
  Link2,
  Unlink,
  Paperclip,
  Image,
  Video,
  Music,
  Mic,
  MicOff,
  VideoOff,
  Pause,
  Play,
  Square as SquareIcon,
  Circle,
  Triangle,
  Hexagon,
  Pentagon,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowUpLeft,
  ArrowDownRight,
  ArrowDownLeft,
  ChevronUp,
  ChevronLeft,
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  FlipVertical,
  ZoomIn,
  ZoomOut,
  Move,
  Maximize,
  Minimize,
  Expand,
  Shrink,
  Crop,
  Scissors,
  PenTool,
  Brush,
  Eraser,
  Highlighter,
  Type,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Indent,
  Outdent,
  ListOrdered,
  ListTodo,
  Quote,
  Code,
  Code2,
  Terminal,
  GitBranch,
  GitMerge,
  GitCommit,
  GitPullRequest,
  GitFork,
  Archive,
  ArchiveRestore,
  File,
  FileText as FileTextIcon,
  FilePlus,
  FileMinus,
  FileCheck,
  FileX,
  FileSearch,
  FileCopy,
  FileLock,
  FileUnlock,
  FileWarning,
  FileQuestion,
  FilePlus as FilePlusIcon,
  FileMinus as FileMinusIcon,
  FileCheck as FileCheckIcon,
  FileX as FileXIcon,
  FileSearch as FileSearchIcon,
  FileCopy as FileCopyIcon,
  FileLock as FileLockIcon,
  FileUnlock as FileUnlockIcon,
  FileWarning as FileWarningIcon,
  FileQuestion as FileQuestionIcon,
  Folder,
  FolderPlus,
  FolderMinus,
  FolderOpen,
  FolderCheck,
  FolderX,
  FolderSearch,
  FolderCopy,
  FolderLock,
  FolderUnlock,
  FolderWarning,
  FolderQuestion,
  Home,
  Building2,
  Store,
  ShoppingCart,
  ShoppingBag,
  ShoppingBasket,
  Receipt,
  Percent,
  DollarSign as DollarSignIcon,
  PoundSterling,
  Euro,
  Currency,
  CreditCard as CreditCardIcon,
  Banknote,
  PiggyBank,
  Wallet,
  TrendingDown,
  PieChart,
  LineChart,
  BarChart,
  BarChart2,
  BarChart3 as BarChart3Icon,
  BarChart4,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  ZapOff,
  Battery as BatteryIcon,
  BatteryLow as BatteryLowIcon,
  BatteryFull as BatteryFullIcon,
  Power as PowerIcon,
  PowerOff as PowerOffIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Cloud as CloudIcon,
  CloudRain as CloudRainIcon,
  CloudSnow as CloudSnowIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
  Star as StarIcon,
  Heart as HeartIcon,
  ThumbsUp as ThumbsUpIcon,
  ThumbsDown as ThumbsDownIcon,
  Share2 as Share2Icon,
  Link as LinkIcon,
  Link2 as Link2Icon,
  Unlink as UnlinkIcon,
  Paperclip as PaperclipIcon,
  Image as ImageIcon,
  Video as VideoIcon,
  Music as MusicIcon,
  Mic as MicIcon,
  MicOff as MicOffIcon,
  VideoOff as VideoOffIcon,
  Pause as PauseIcon,
  Play as PlayIcon,
  Circle as CircleIcon,
  Triangle as TriangleIcon,
  Hexagon as HexagonIcon,
  Pentagon as PentagonIcon,
  ArrowUp as ArrowUpIcon,
  ArrowDown as ArrowDownIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  ArrowUpRight as ArrowUpRightIcon,
  ArrowUpLeft as ArrowUpLeftIcon,
  ArrowDownRight as ArrowDownRightIcon,
  ArrowDownLeft as ArrowDownLeftIcon,
  ChevronUp as ChevronUpIcon,
  ChevronLeft as ChevronLeftIcon,
  RotateCw as RotateCwIcon,
  RotateCcw as RotateCcwIcon,
  FlipHorizontal as FlipHorizontalIcon,
  FlipVertical as FlipVerticalIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  Move as MoveIcon,
  Maximize as MaximizeIcon,
  Minimize as MinimizeIcon,
  Expand as ExpandIcon,
  Shrink as ShrinkIcon,
  Crop as CropIcon,
  Scissors as ScissorsIcon,
  PenTool as PenToolIcon,
  Brush as BrushIcon,
  Eraser as EraserIcon,
  Highlighter as HighlighterIcon,
  Type as TypeIcon,
  Bold as BoldIcon,
  Italic as ItalicIcon,
  Underline as UnderlineIcon,
  Strikethrough as StrikethroughIcon,
  AlignLeft as AlignLeftIcon,
  AlignCenter as AlignCenterIcon,
  AlignRight as AlignRightIcon,
  AlignJustify as AlignJustifyIcon,
  Indent as IndentIcon,
  Outdent as OutdentIcon,
  ListOrdered as ListOrderedIcon,
  ListTodo as ListTodoIcon,
  Quote as QuoteIcon,
  Code as CodeIcon,
  Code2 as Code2Icon,
  Terminal as TerminalIcon,
  GitBranch as GitBranchIcon,
  GitMerge as GitMergeIcon,
  GitCommit as GitCommitIcon,
  GitPullRequest as GitPullRequestIcon,
  GitFork as GitForkIcon,
  Archive as ArchiveIcon,
  ArchiveRestore as ArchiveRestoreIcon,
  File as FileIcon,
  Folder as FolderIcon,
  FolderPlus as FolderPlusIcon,
  FolderMinus as FolderMinusIcon,
  FolderOpen as FolderOpenIcon,
  FolderCheck as FolderCheckIcon,
  FolderX as FolderXIcon,
  FolderSearch as FolderSearchIcon,
  FolderCopy as FolderCopyIcon,
  FolderLock as FolderLockIcon,
  FolderUnlock as FolderUnlockIcon,
  FolderWarning as FolderWarningIcon,
  FolderQuestion as FolderQuestionIcon,
  Home as HomeIcon,
  Building2 as Building2Icon,
  Store as StoreIcon,
  ShoppingCart as ShoppingCartIcon,
  ShoppingBag as ShoppingBagIcon,
  ShoppingBasket as ShoppingBasketIcon,
  Receipt as ReceiptIcon,
  Percent as PercentIcon,
  PoundSterling as PoundSterlingIcon,
  Euro as EuroIcon,
  Currency as CurrencyIcon,
  Banknote as BanknoteIcon,
  PiggyBank as PiggyBankIcon,
  Wallet as WalletIcon,
  TrendingDown as TrendingDownIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  BarChart as BarChartIcon,
  BarChart2 as BarChart2Icon,
  BarChart4 as BarChart4Icon,
  Activity as ActivityIcon2,
  Zap as ZapIcon2,
  ZapOff as ZapOffIcon,
  Battery as BatteryIcon2,
  BatteryLow as BatteryLowIcon2,
  BatteryFull as BatteryFullIcon2,
  Power as PowerIcon2,
  PowerOff as PowerOffIcon2,
  Download as DownloadIcon2,
  Upload as UploadIcon2,
  Cloud as CloudIcon2,
  CloudRain as CloudRainIcon2,
  CloudSnow as CloudSnowIcon2,
  Sun as SunIcon2,
  Moon as MoonIcon2,
  Star as StarIcon2,
  Heart as HeartIcon2,
  ThumbsUp as ThumbsUpIcon2,
  ThumbsDown as ThumbsDownIcon2,
  Share2 as Share2Icon2,
  Link as LinkIcon2,
  Link2 as Link2Icon2,
  Unlink as UnlinkIcon2,
  Paperclip as PaperclipIcon2,
  Image as ImageIcon2,
  Video as VideoIcon2,
  Music as MusicIcon2,
  Mic as MicIcon2,
  MicOff as MicOffIcon2,
  VideoOff as VideoOffIcon2,
  Pause as PauseIcon2,
  Play as PlayIcon2,
  Circle as CircleIcon2,
  Triangle as TriangleIcon2,
  Hexagon as HexagonIcon2,
  Pentagon as PentagonIcon2,
  ArrowUp as ArrowUpIcon2,
  ArrowDown as ArrowDownIcon2,
  ArrowLeft as ArrowLeftIcon2,
  ArrowRight as ArrowRightIcon2,
  ArrowUpRight as ArrowUpRightIcon2,
  ArrowUpLeft as ArrowUpLeftIcon2,
  ArrowDownRight as ArrowDownRightIcon2,
  ArrowDownLeft as ArrowDownLeftIcon2,
  ChevronUp as ChevronUpIcon2,
  ChevronLeft as ChevronLeftIcon2,
  RotateCw as RotateCwIcon2,
  RotateCcw as RotateCcwIcon2,
  FlipHorizontal as FlipHorizontalIcon2,
  FlipVertical as FlipVerticalIcon2,
  ZoomIn as ZoomInIcon2,
  ZoomOut as ZoomOutIcon2,
  Move as MoveIcon2,
  Maximize as MaximizeIcon2,
  Minimize as MinimizeIcon2,
  Expand as ExpandIcon2,
  Shrink as ShrinkIcon2,
  Crop as CropIcon2,
  Scissors as ScissorsIcon2,
  PenTool as PenToolIcon2,
  Brush as BrushIcon2,
  Eraser as EraserIcon2,
  Highlighter as HighlighterIcon2,
  Type as TypeIcon2,
  Bold as BoldIcon2,
  Italic as ItalicIcon2,
  Underline as UnderlineIcon2,
  Strikethrough as StrikethroughIcon2,
  AlignLeft as AlignLeftIcon2,
  AlignCenter as AlignCenterIcon2,
  AlignRight as AlignRightIcon2,
  AlignJustify as AlignJustifyIcon2,
  Indent as IndentIcon2,
  Outdent as OutdentIcon2,
  ListOrdered as ListOrderedIcon2,
  ListTodo as ListTodoIcon2,
  Quote as QuoteIcon2,
  Code as CodeIcon2,
  Code2 as Code2Icon2,
  Terminal as TerminalIcon2,
  GitBranch as GitBranchIcon2,
  GitMerge as GitMergeIcon2,
  GitCommit as GitCommitIcon2,
  GitPullRequest as GitPullRequestIcon2,
  GitFork as GitForkIcon2,
  Archive as ArchiveIcon2,
  ArchiveRestore as ArchiveRestoreIcon2,
  File as FileIcon2,
  Folder as FolderIcon2,
  FolderPlus as FolderPlusIcon2,
  FolderMinus as FolderMinusIcon2,
  FolderOpen as FolderOpenIcon2,
  FolderCheck as FolderCheckIcon2,
  FolderX as FolderXIcon2,
  FolderSearch as FolderSearchIcon2,
  FolderCopy as FolderCopyIcon2,
  FolderLock as FolderLockIcon2,
  FolderUnlock as FolderUnlockIcon2,
  FolderWarning as FolderWarningIcon2,
  FolderQuestion as FolderQuestionIcon2,
  Home as HomeIcon2,
  Building2 as Building2Icon2,
  Store as StoreIcon2,
  ShoppingCart as ShoppingCartIcon2,
  ShoppingBag as ShoppingBagIcon2,
  ShoppingBasket as ShoppingBasketIcon2,
  Receipt as ReceiptIcon2,
  Percent as PercentIcon2,
  PoundSterling as PoundSterlingIcon2,
  Euro as EuroIcon2,
  Currency as CurrencyIcon2,
  Banknote as BanknoteIcon2,
  PiggyBank as PiggyBankIcon2,
  Wallet as WalletIcon2,
  TrendingDown as TrendingDownIcon2,
  PieChart as PieChartIcon2,
  LineChart as LineChartIcon2,
  BarChart as BarChartIcon2,
  BarChart2 as BarChart2Icon2,
  BarChart4 as BarChart4Icon2,
  Activity as ActivityIcon3,
  Zap as ZapIcon3,
  ZapOff as ZapOffIcon2,
  Battery as BatteryIcon3,
  BatteryLow as BatteryLowIcon3,
  BatteryFull as BatteryFullIcon3,
  Power as PowerIcon3,
  PowerOff as PowerOffIcon3,
  Download as DownloadIcon3,
  Upload as UploadIcon3,
  Cloud as CloudIcon3,
  CloudRain as CloudRainIcon3,
  CloudSnow as CloudSnowIcon3,
  Sun as SunIcon3,
  Moon as MoonIcon3,
  Star as StarIcon3,
  Heart as HeartIcon3,
  ThumbsUp as ThumbsUpIcon3,
  ThumbsDown as ThumbsDownIcon3,
  Share2 as Share2Icon3,
  Link as LinkIcon3,
  Link2 as Link2Icon3,
  Unlink as UnlinkIcon3,
  Paperclip as PaperclipIcon3,
  Image as ImageIcon3,
  Video as VideoIcon3,
  Music as MusicIcon3,
  Mic as MicIcon3,
  MicOff as MicOffIcon3,
  VideoOff as VideoOffIcon3,
  Pause as PauseIcon3,
  Play as PlayIcon3,
  Circle as CircleIcon3,
  Triangle as TriangleIcon3,
  Hexagon as HexagonIcon3,
  Pentagon as PentagonIcon3,
  ArrowUp as ArrowUpIcon3,
  ArrowDown as ArrowDownIcon3,
  ArrowLeft as ArrowLeftIcon3,
  ArrowRight as ArrowRightIcon3,
  ArrowUpRight as ArrowUpRightIcon3,
  ArrowUpLeft as ArrowUpLeftIcon3,
  ArrowDownRight as ArrowDownRightIcon3,
  ArrowDownLeft as ArrowDownLeftIcon3,
  ChevronUp as ChevronUpIcon3,
  ChevronLeft as ChevronLeftIcon3,
  RotateCw as RotateCwIcon3,
  RotateCcw as RotateCcwIcon3,
  FlipHorizontal as FlipHorizontalIcon3,
  FlipVertical as FlipVerticalIcon3,
  ZoomIn as ZoomInIcon3,
  ZoomOut as ZoomOutIcon3,
  Move as MoveIcon3,
  Maximize as MaximizeIcon3,
  Minimize as MinimizeIcon3,
  Expand as ExpandIcon3,
  Shrink as ShrinkIcon3,
  Crop as CropIcon3,
  Scissors as ScissorsIcon3,
  PenTool as PenToolIcon3,
  Brush as BrushIcon3,
  Eraser as EraserIcon3,
  Highlighter as HighlighterIcon3,
  Type as TypeIcon3,
  Bold as BoldIcon3,
  Italic as ItalicIcon3,
  Underline as UnderlineIcon3,
  Strikethrough as StrikethroughIcon3,
  AlignLeft as AlignLeftIcon3,
  AlignCenter as AlignCenterIcon3,
  AlignRight as AlignRightIcon3,
  AlignJustify as AlignJustifyIcon3,
  Indent as IndentIcon3,
  Outdent as OutdentIcon3,
  ListOrdered as ListOrderedIcon3,
  ListTodo as ListTodoIcon3,
  Quote as QuoteIcon3,
  Code as CodeIcon3,
  Code2 as Code2Icon3,
  Terminal as TerminalIcon3,
  GitBranch as GitBranchIcon3,
  GitMerge as GitMergeIcon3,
  GitCommit as GitCommitIcon3,
  GitPullRequest as GitPullRequestIcon3,
  GitFork as GitForkIcon3,
  Archive as ArchiveIcon3,
  ArchiveRestore as ArchiveRestoreIcon3,
  File as FileIcon3,
  Folder as FolderIcon3,
  FolderPlus as FolderPlusIcon3,
  FolderMinus as FolderMinusIcon3,
  FolderOpen as FolderOpenIcon3,
  FolderCheck as FolderCheckIcon3,
  FolderX as FolderXIcon3,
  FolderSearch as FolderSearchIcon3,
  FolderCopy as FolderCopyIcon3,
  FolderLock as FolderLockIcon3,
  FolderUnlock as FolderUnlockIcon3,
  FolderWarning as FolderWarningIcon3,
  FolderQuestion as FolderQuestionIcon3,
  Home as HomeIcon3,
  Building2 as Building2Icon3,
  Store as StoreIcon3,
  ShoppingCart as ShoppingCartIcon3,
  ShoppingBag as ShoppingBagIcon3,
  ShoppingBasket as ShoppingBasketIcon3,
  Receipt as ReceiptIcon3,
  Percent as PercentIcon3,
  PoundSterling as PoundSterlingIcon3,
  Euro as EuroIcon3,
  Currency as CurrencyIcon3,
  Banknote as BanknoteIcon3,
  PiggyBank as PiggyBankIcon3,
  Wallet as WalletIcon3,
  TrendingDown as TrendingDownIcon3,
  PieChart as PieChartIcon3,
  LineChart as LineChartIcon3,
  BarChart as BarChartIcon3,
  BarChart2 as BarChart2Icon3,
  BarChart4 as BarChart4Icon3
} from 'lucide-react';

interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'user';
  status: 'active' | 'inactive' | 'suspended';
  avatar: string;
  department: string;
  lastLogin: string;
  createdAt: string;
  permissions: string[];
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  createdAt: string;
}

interface SystemSetting {
  id: string;
  category: string;
  key: string;
  label: string;
  value: string | boolean | number;
  type: 'string' | 'boolean' | 'number' | 'select';
  options?: string[];
  description: string;
  isPublic: boolean;
  lastModified: string;
  modifiedBy: string;
}

interface ActivityLog {
  id: string;
  userId: string;
  username: string;
  action: string;
  resource: string;
  details: string;
  ipAddress: string;
  timestamp: string;
  status: 'success' | 'failure' | 'warning';
}

const SystemSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'permissions' | 'settings' | 'logs'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    general: true,
    security: false,
    notifications: false,
    appearance: false,
    system: false,
    backup: false
  });
  
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      username: 'admin',
      email: 'admin@example.com',
      role: 'admin',
      status: 'active',
      avatar: '/avatars/admin.jpg',
      department: '系统管理',
      lastLogin: '2024-01-20 09:30:00',
      createdAt: '2023-01-15',
      permissions: ['user:read', 'user:write', 'user:delete', 'role:read', 'role:write', 'role:delete', 'system:read', 'system:write']
    },
    {
      id: '2',
      username: 'manager',
      email: 'manager@example.com',
      role: 'manager',
      status: 'active',
      avatar: '/avatars/manager.jpg',
      department: '企业管理',
      lastLogin: '2024-01-20 08:45:00',
      createdAt: '2023-02-20',
      permissions: ['user:read', 'user:write', 'role:read', 'system:read']
    },
    {
      id: '3',
      username: 'user1',
      email: 'user1@example.com',
      role: 'user',
      status: 'active',
      avatar: '/avatars/user1.jpg',
      department: '企业服务',
      lastLogin: '2024-01-19 16:20:00',
      createdAt: '2023-03-10',
      permissions: ['user:read']
    },
    {
      id: '4',
      username: 'user2',
      email: 'user2@example.com',
      role: 'user',
      status: 'inactive',
      avatar: '/avatars/user2.jpg',
      department: '企业服务',
      lastLogin: '2024-01-15 14:30:00',
      createdAt: '2023-04-05',
      permissions: ['user:read']
    }
  ]);
  
  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      name: '系统管理员',
      description: '拥有系统所有权限，可以管理用户、角色和系统设置',
      permissions: ['user:read', 'user:write', 'user:delete', 'role:read', 'role:write', 'role:delete', 'system:read', 'system:write'],
      userCount: 1,
      createdAt: '2023-01-15'
    },
    {
      id: '2',
      name: '企业管理员',
      description: '可以管理企业信息和查看系统数据',
      permissions: ['user:read', 'user:write', 'role:read', 'system:read'],
      userCount: 3,
      createdAt: '2023-01-20'
    },
    {
      id: '3',
      name: '普通用户',
      description: '只能查看基本信息和执行基本操作',
      permissions: ['user:read'],
      userCount: 12,
      createdAt: '2023-01-25'
    }
  ]);
  
  const [systemSettings, setSystemSettings] = useState<SystemSetting[]>([
    {
      id: '1',
      category: 'general',
      key: 'site_name',
      label: '网站名称',
      value: '奉节县企业服务平台',
      type: 'string',
      description: '显示在网站标题和页面中的名称',
      isPublic: true,
      lastModified: '2024-01-10',
      modifiedBy: 'admin'
    },
    {
      id: '2',
      category: 'general',
      key: 'site_description',
      label: '网站描述',
      value: '为奉节县企业提供全方位服务的综合平台',
      type: 'string',
      description: '网站的简短描述，用于SEO和页面介绍',
      isPublic: true,
      lastModified: '2024-01-10',
      modifiedBy: 'admin'
    },
    {
      id: '3',
      category: 'general',
      key: 'admin_email',
      label: '管理员邮箱',
      value: 'admin@fengjie.gov.cn',
      type: 'string',
      description: '接收系统通知和管理员联系邮箱',
      isPublic: false,
      lastModified: '2024-01-05',
      modifiedBy: 'admin'
    },
    {
      id: '4',
      category: 'security',
      key: 'password_min_length',
      label: '密码最小长度',
      value: 8,
      type: 'number',
      description: '用户密码的最小字符数要求',
      isPublic: false,
      lastModified: '2023-12-20',
      modifiedBy: 'admin'
    },
    {
      id: '5',
      category: 'security',
      key: 'session_timeout',
      label: '会话超时时间（分钟）',
      value: 30,
      type: 'number',
      description: '用户无操作后自动退出的时间',
      isPublic: false,
      lastModified: '2023-12-20',
      modifiedBy: 'admin'
    },
    {
      id: '6',
      category: 'security',
      key: 'two_factor_auth',
      label: '启用双因素认证',
      value: false,
      type: 'boolean',
      description: '是否要求用户使用双因素认证登录',
      isPublic: false,
      lastModified: '2023-12-15',
      modifiedBy: 'admin'
    },
    {
      id: '7',
      category: 'notifications',
      key: 'email_notifications',
      label: '邮件通知',
      value: true,
      type: 'boolean',
      description: '是否启用系统邮件通知',
      isPublic: false,
      lastModified: '2023-12-10',
      modifiedBy: 'admin'
    },
    {
      id: '8',
      category: 'notifications',
      key: 'sms_notifications',
      label: '短信通知',
      value: false,
      type: 'boolean',
      description: '是否启用系统短信通知',
      isPublic: false,
      lastModified: '2023-12-10',
      modifiedBy: 'admin'
    },
    {
      id: '9',
      category: 'appearance',
      key: 'theme',
      label: '主题',
      value: 'light',
      type: 'select',
      options: ['light', 'dark', 'auto'],
      description: '系统界面主题',
      isPublic: true,
      lastModified: '2024-01-15',
      modifiedBy: 'admin'
    },
    {
      id: '10',
      category: 'appearance',
      key: 'primary_color',
      label: '主题色',
      value: '#3B82F6',
      type: 'string',
      description: '系统主要颜色',
      isPublic: true,
      lastModified: '2024-01-15',
      modifiedBy: 'admin'
    }
  ]);
  
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    {
      id: '1',
      userId: '1',
      username: 'admin',
      action: '登录',
      resource: '系统',
      details: '管理员登录系统',
      ipAddress: '192.168.1.100',
      timestamp: '2024-01-20 09:30:00',
      status: 'success'
    },
    {
      id: '2',
      userId: '2',
      username: 'manager',
      action: '查看',
      resource: '企业列表',
      details: '查看企业入驻申请列表',
      ipAddress: '192.168.1.101',
      timestamp: '2024-01-20 08:45:00',
      status: 'success'
    },
    {
      id: '3',
      userId: '3',
      username: 'user1',
      action: '登录失败',
      resource: '系统',
      details: '密码错误，登录失败',
      ipAddress: '192.168.1.102',
      timestamp: '2024-01-19 16:20:00',
      status: 'failure'
    },
    {
      id: '4',
      userId: '1',
      username: 'admin',
      action: '修改',
      resource: '系统设置',
      details: '修改网站名称为"奉节县企业服务平台"',
      ipAddress: '192.168.1.100',
      timestamp: '2024-01-10 14:30:00',
      status: 'success'
    },
    {
      id: '5',
      userId: '2',
      username: 'manager',
      action: '创建',
      resource: '用户',
      details: '创建新用户"test_user"',
      ipAddress: '192.168.1.101',
      timestamp: '2024-01-08 11:20:00',
      status: 'success'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'inactive':
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'suspended':
      case 'failure':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'manager':
        return 'bg-blue-100 text-blue-800';
      case 'user':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return '系统管理员';
      case 'manager':
        return '企业管理员';
      case 'user':
        return '普通用户';
      default:
        return role;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return '活跃';
      case 'inactive':
        return '未激活';
      case 'suspended':
        return '已暂停';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
      case 'success':
        return <CheckCircle className="h-4 w-4" />;
      case 'inactive':
      case 'warning':
        return <AlertCircle className="h-4 w-4" />;
      case 'suspended':
      case 'failure':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const updateSetting = (id: string, value: any) => {
    setSystemSettings(prev => prev.map(setting => 
      setting.id === id 
        ? { 
            ...setting, 
            value, 
            lastModified: new Date().toISOString().split('T')[0],
            modifiedBy: 'admin'
          } 
        : setting
    ));
  };

  const groupedSettings = systemSettings.reduce((acc, setting) => {
    if (!acc[setting.category]) {
      acc[setting.category] = [];
    }
    acc[setting.category].push(setting);
    return acc;
  }, {} as { [key: string]: SystemSetting[] });

  const categoryLabels = {
    general: '常规设置',
    security: '安全设置',
    notifications: '通知设置',
    appearance: '外观设置',
    system: '系统设置',
    backup: '备份设置'
  };

  const renderSettingInput = (setting: SystemSetting) => {
    switch (setting.type) {
      case 'boolean':
        return (
          <button
            onClick={() => updateSetting(setting.id, !setting.value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              setting.value ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                setting.value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        );
      case 'number':
        return (
          <input
            type="number"
            value={setting.value}
            onChange={(e) => updateSetting(setting.id, parseInt(e.target.value))}
            className="block w-full max-w-xs rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        );
      case 'select':
        return (
          <select
            value={setting.value}
            onChange={(e) => updateSetting(setting.id, e.target.value)}
            className="block w-full max-w-xs rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            {setting.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      default:
        return (
          <input
            type="text"
            value={setting.value}
            onChange={(e) => updateSetting(setting.id, e.target.value)}
            className="block w-full max-w-xs rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        );
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">系统设置</h1>
          <p className="text-gray-600">管理用户、角色、权限和系统配置</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  用户管理
                </div>
              </button>
              <button
                onClick={() => setActiveTab('roles')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'roles'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  角色管理
                </div>
              </button>
              <button
                onClick={() => setActiveTab('permissions')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'permissions'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Key className="h-5 w-5 mr-2" />
                  权限管理
                </div>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'settings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  系统配置
                </div>
              </button>
              <button
                onClick={() => setActiveTab('logs')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'logs'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  操作日志
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'users' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 sm:mb-0">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="搜索用户..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm border rounded-md"
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                      >
                        <option value="all">所有角色</option>
                        <option value="admin">系统管理员</option>
                        <option value="manager">企业管理员</option>
                        <option value="user">普通用户</option>
                      </select>
                      <select
                        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm border rounded-md"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                      >
                        <option value="all">所有状态</option>
                        <option value="active">活跃</option>
                        <option value="inactive">未激活</option>
                        <option value="suspended">已暂停</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowUserModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    添加用户
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          用户信息
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          角色
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          部门
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          状态
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          最后登录
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{user.username}</div>
                                <div className="text-sm text-gray-500">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleColor(user.role)}`}>
                              {getRoleLabel(user.role)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.department}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(user.status)}`}>
                              {getStatusLabel(user.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.lastLogin}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => setSelectedUser(user)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button className="text-gray-400 hover:text-blue-600">
                                <Edit className="h-4 w-4" />
                              </button>
                              <button className="text-gray-400 hover:text-red-600">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'roles' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="搜索角色..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => setShowRoleModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    添加角色
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {roles
                    .filter(role => 
                      role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      role.description.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((role) => (
                    <motion.div
                      key={role.id}
                      whileHover={{ y: -5 }}
                      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-medium text-gray-900">{role.name}</h3>
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                            {role.userCount} 用户
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">{role.description}</p>
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">权限列表</h4>
                          <div className="flex flex-wrap gap-1">
                            {role.permissions.slice(0, 3).map((permission, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                              >
                                {permission}
                              </span>
                            ))}
                            {role.permissions.length > 3 && (
                              <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">
                                +{role.permissions.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-sm text-gray-500 mb-4">
                          创建时间: {role.createdAt}
                        </div>
                        <div className="flex justify-between">
                          <button
                            onClick={() => setSelectedRole(role)}
                            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            查看详情
                          </button>
                          <div className="flex space-x-2">
                            <button className="text-gray-400 hover:text-blue-600">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-gray-400 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'permissions' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">权限管理</h3>
                  <button
                    onClick={() => setShowPermissionModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    添加权限
                  </button>
                </div>

                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <ul className="divide-y divide-gray-200">
                    {[
                      { name: 'user:read', description: '查看用户信息', category: '用户管理' },
                      { name: 'user:write', description: '创建和编辑用户', category: '用户管理' },
                      { name: 'user:delete', description: '删除用户', category: '用户管理' },
                      { name: 'role:read', description: '查看角色信息', category: '角色管理' },
                      { name: 'role:write', description: '创建和编辑角色', category: '角色管理' },
                      { name: 'role:delete', description: '删除角色', category: '角色管理' },
                      { name: 'system:read', description: '查看系统设置', category: '系统管理' },
                      { name: 'system:write', description: '修改系统设置', category: '系统管理' },
                      { name: 'enterprise:read', description: '查看企业信息', category: '企业管理' },
                      { name: 'enterprise:write', description: '创建和编辑企业', category: '企业管理' },
                      { name: 'enterprise:delete', description: '删除企业', category: '企业管理' },
                      { name: 'finance:read', description: '查看金融产品', category: '金融服务' },
                      { name: 'finance:write', description: '创建和编辑金融产品', category: '金融服务' },
                      { name: 'talent:read', description: '查看人才招聘', category: '人才服务' },
                      { name: 'talent:write', description: '创建和编辑招聘信息', category: '人才服务' },
                      { name: 'logistics:read', description: '查看物流信息', category: '物流服务' },
                      { name: 'logistics:write', description: '创建和编辑物流信息', category: '物流服务' }
                    ].map((permission, index) => (
                      <li key={index}>
                        <div className="px-4 py-4 flex items-center sm:px-6">
                          <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between">
                            <div>
                              <div className="flex text-sm">
                                <p className="font-medium text-blue-600 truncate">{permission.name}</p>
                                <p className="ml-1 flex-shrink-0 font-normal text-gray-500">
                                  {permission.category}
                                </p>
                              </div>
                              <div className="mt-2 flex">
                                <div className="flex items-center text-sm text-gray-500">
                                  <p>{permission.description}</p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-4 flex-shrink-0 sm:mt-0 sm:ml-5">
                              <div className="flex overflow-hidden -space-x-1">
                                {roles.filter(role => role.permissions.includes(permission.name)).map(role => (
                                  <div
                                    key={role.id}
                                    className="inline-block h-6 w-6 rounded-full overflow-hidden bg-gray-100 border-2 border-white"
                                    title={role.name}
                                  >
                                    <span className="flex items-center justify-center h-full text-xs font-medium text-gray-600">
                                      {role.name.charAt(0)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="ml-5 flex-shrink-0">
                            <button className="font-medium text-blue-600 hover:text-blue-900">
                              编辑
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">系统配置</h3>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <Save className="h-4 w-4 mr-2" />
                    保存设置
                  </button>
                </div>

                <div className="space-y-6">
                  {Object.entries(groupedSettings).map(([category, settings]) => (
                    <div key={category} className="bg-white border border-gray-200 rounded-lg shadow-sm">
                      <div
                        className="px-6 py-4 border-b border-gray-200 cursor-pointer flex items-center justify-between"
                        onClick={() => toggleSection(category)}
                      >
                        <h3 className="text-lg font-medium text-gray-900">
                          {categoryLabels[category as keyof typeof categoryLabels]}
                        </h3>
                        <div className="flex items-center">
                          <span className="mr-2 text-sm text-gray-500">{settings.length} 项设置</span>
                          {expandedSections[category] ? (
                            <ChevronUp className="h-5 w-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                      
                      {expandedSections[category] && (
                        <div className="px-6 py-4">
                          <div className="space-y-4">
                            {settings.map((setting) => (
                              <div key={setting.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                                <div className="flex-1">
                                  <div className="flex items-center">
                                    <label htmlFor={setting.key} className="text-sm font-medium text-gray-900">
                                      {setting.label}
                                    </label>
                                    {setting.isPublic && (
                                      <Globe className="ml-2 h-4 w-4 text-gray-400" title="公开设置" />
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-500 mt-1">{setting.description}</p>
                                </div>
                                <div className="ml-4">
                                  {renderSettingInput(setting)}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'logs' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="搜索日志..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <Download className="h-4 w-4 mr-2" />
                      导出日志
                    </button>
                    <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                      <Trash2 className="h-4 w-4 mr-2" />
                      清空日志
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          用户
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          操作
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          资源
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          详情
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          IP地址
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          时间
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          状态
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {log.username}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {log.action}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {log.resource}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            <div className="max-w-xs truncate" title={log.details}>
                              {log.details}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {log.ipAddress}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {log.timestamp}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(log.status)}`}>
                              <span className="flex items-center">
                                {getStatusIcon(log.status)}
                                <span className="ml-1">
                                  {log.status === 'success' ? '成功' : 
                                   log.status === 'failure' ? '失败' : '警告'}
                                </span>
                              </span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 用户详情模态框 */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="w-full">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                        用户详情
                      </h3>
                      <div className="mt-2">
                        <div className="flex items-center mb-4">
                          <img
                            className="h-16 w-16 rounded-full"
                            src={selectedUser.avatar}
                            alt={selectedUser.username}
                          />
                          <div className="ml-4">
                            <h4 className="text-lg font-medium text-gray-900">{selectedUser.username}</h4>
                            <p className="text-sm text-gray-500">{selectedUser.email}</p>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-500">角色</p>
                              <p className="text-sm font-medium text-gray-900">
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleColor(selectedUser.role)}`}>
                                  {getRoleLabel(selectedUser.role)}
                                </span>
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">状态</p>
                              <p className="text-sm font-medium text-gray-900">
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(selectedUser.status)}`}>
                                  {getStatusLabel(selectedUser.status)}
                                </span>
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">部门</p>
                              <p className="text-sm font-medium text-gray-900">{selectedUser.department}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">创建时间</p>
                              <p className="text-sm font-medium text-gray-900">{selectedUser.createdAt}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">最后登录</p>
                              <p className="text-sm font-medium text-gray-900">{selectedUser.lastLogin}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">用户ID</p>
                              <p className="text-sm font-medium text-gray-900">{selectedUser.id}</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">权限列表</h4>
                          <div className="flex flex-wrap gap-1">
                            {selectedUser.permissions.map((permission, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                              >
                                {permission}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => setSelectedUser(null)}
                  >
                    关闭
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 角色详情模态框 */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="w-full">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                        角色详情
                      </h3>
                      <div className="mt-2">
                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-500">角色名称</p>
                              <p className="text-sm font-medium text-gray-900">{selectedRole.name}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">用户数量</p>
                              <p className="text-sm font-medium text-gray-900">{selectedRole.userCount}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">创建时间</p>
                              <p className="text-sm font-medium text-gray-900">{selectedRole.createdAt}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">角色ID</p>
                              <p className="text-sm font-medium text-gray-900">{selectedRole.id}</p>
                            </div>
                          </div>
                        </div>
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">角色描述</h4>
                          <p className="text-sm text-gray-600">{selectedRole.description}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">权限列表</h4>
                          <div className="flex flex-wrap gap-1">
                            {selectedRole.permissions.map((permission, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full"
                              >
                                {permission}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => setSelectedRole(null)}
                  >
                    关闭
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SystemSettings;