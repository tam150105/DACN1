import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '../layouts/SiteLayout'
import { AdminAnalyticsPage } from '../features/pages/AdminAnalyticsPage'
import { AdminCommentsPage } from '../features/pages/AdminCommentsPage'
import { AdminDashboardPage } from '../features/pages/AdminDashboardPage'
import { AdminModerationPage } from '../features/pages/AdminModerationPage'
import { AdminPostsPage } from '../features/pages/AdminPostsPage'
import { AdminUsersPage } from '../features/pages/AdminUsersPage'
import { CartPage } from '../features/pages/CartPage'
import { CheckoutPage } from '../features/pages/CheckoutPage'
import { CommunityPage } from '../features/pages/CommunityPage'
import { CommunityPostPage } from '../features/pages/CommunityPostPage'
import { ComparisonPage } from '../features/pages/ComparisonPage'
import { FavoritesPage } from '../features/pages/FavoritesPage'
import { ForgotPasswordPage } from '../features/pages/ForgotPasswordPage'
import { HomePage } from '../features/pages/HomePage'
import { LoginPage } from '../features/pages/LoginPage'
import { MatchDetailPage } from '../features/pages/MatchDetailPage'
import { MatchesPage } from '../features/pages/MatchesPage'
import { MyCommentsPage } from '../features/pages/MyCommentsPage'
import { MyPostsPage } from '../features/pages/MyPostsPage'
import { NewsDetailPage } from '../features/pages/NewsDetailPage'
import { NewsPage } from '../features/pages/NewsPage'
import { NotFoundPage } from '../features/pages/NotFoundPage'
import { NotificationsPage } from '../features/pages/NotificationsPage'
import { OrderSuccessPage } from '../features/pages/OrderSuccessPage'
import { OrdersPage } from '../features/pages/OrdersPage'
import { PlayerDetailPage } from '../features/pages/PlayerDetailPage'
import { PlayersPage } from '../features/pages/PlayersPage'
import { ProductDetailPage } from '../features/pages/ProductDetailPage'
import { ProfilePage } from '../features/pages/ProfilePage'
import { RegisterPage } from '../features/pages/RegisterPage'
import { SearchPage } from '../features/pages/SearchPage'
import { SettingsPage } from '../features/pages/SettingsPage'
import { StorePage } from '../features/pages/StorePage'
import { TeamDetailPage } from '../features/pages/TeamDetailPage'
import { TeamsPage } from '../features/pages/TeamsPage'
import { TournamentDetailPage } from '../features/pages/TournamentDetailPage'
import { TournamentsPage } from '../features/pages/TournamentsPage'
import { TrendingPage } from '../features/pages/TrendingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/detail" element={<NewsDetailPage />} />
          <Route path="/matches" element={<MatchesPage />} />
          <Route path="/matches/detail" element={<MatchDetailPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/teams/detail" element={<TeamDetailPage />} />
          <Route path="/players" element={<PlayersPage />} />
          <Route path="/players/detail" element={<PlayerDetailPage />} />
          <Route path="/comparison" element={<ComparisonPage />} />
          <Route path="/tournaments" element={<TournamentsPage />} />
          <Route path="/tournaments/detail" element={<TournamentDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/community/post" element={<CommunityPostPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/store/detail" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order/success" element={<OrderSuccessPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />
          <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/posts" element={<MyPostsPage />} />
          <Route path="/profile/comments" element={<MyCommentsPage />} />
          <Route path="/profile/favorites" element={<FavoritesPage />} />
          <Route path="/profile/orders" element={<OrdersPage />} />
          <Route path="/profile/settings" element={<SettingsPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/posts" element={<AdminPostsPage />} />
          <Route path="/admin/comments" element={<AdminCommentsPage />} />
          <Route path="/admin/moderation" element={<AdminModerationPage />} />
          <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
