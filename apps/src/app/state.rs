//! Estado central e navegação do Chattr.

/// Seções principais do aplicativo.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Section {
    Conversations,
    Updates,
    Communities,
    Calls,
    Settings,
}

impl Section {
    /// Navegação principal, sem configurações.
    pub const ALL: [Section; 4] = [
        Section::Conversations,
        Section::Updates,
        Section::Communities,
        Section::Calls,
    ];

    pub fn title(self) -> &'static str {
        match self {
            Self::Conversations => "Conversas",
            Self::Updates => "Atualizações",
            Self::Communities => "Comunidades",
            Self::Calls => "Chamadas",
            Self::Settings => "Configurações",
        }
    }

    pub fn icon(self) -> &'static str {
        match self {
            Self::Conversations => "◉",
            Self::Updates => "◷",
            Self::Communities => "◎",
            Self::Calls => "⌕",
            Self::Settings => "⚙",
        }
    }

    pub fn search_hint(self) -> &'static str {
        match self {
            Self::Conversations => "Pesquisar conversas...",
            Self::Updates => "Pesquisar atualizações...",
            Self::Communities => "Pesquisar comunidades...",
            Self::Calls => "Pesquisar chamadas...",
            Self::Settings => "Pesquisar configurações...",
        }
    }

    pub fn empty_title(self) -> &'static str {
        match self {
            Self::Conversations => "Suas conversas começam aqui",
            Self::Updates => "Nenhuma atualização",
            Self::Communities => "Encontre sua comunidade",
            Self::Calls => "Suas chamadas aparecerão aqui",
            Self::Settings => "Configurações do Chattr",
        }
    }

    pub fn empty_description(self) -> &'static str {
        match self {
            Self::Conversations => "Quando houver conversas, elas aparecerão aqui.",

            Self::Updates => "Novidades e atualizações serão exibidas aqui.",

            Self::Communities => "Suas comunidades serão organizadas neste espaço.",

            Self::Calls => "Seu histórico de chamadas ficará disponível aqui.",

            Self::Settings => "Personalize sua experiência no aplicativo.",
        }
    }
}

/// Filtros da lista de conversas.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ChatFilter {
    All,
    Unread,
    Favorites,
    Groups,
}

impl ChatFilter {
    pub const ALL: [ChatFilter; 4] = [Self::All, Self::Unread, Self::Favorites, Self::Groups];

    pub fn title(self) -> &'static str {
        match self {
            Self::All => "Todas",
            Self::Unread => "Não lidas",
            Self::Favorites => "Favoritas",
            Self::Groups => "Grupos",
        }
    }
}

/// Estado compartilhado entre as interfaces.
pub struct AppState {
    pub active_section: Section,
    pub active_filter: ChatFilter,
    pub search_query: String,
}

impl Default for AppState {
    fn default() -> Self {
        Self {
            active_section: Section::Conversations,
            active_filter: ChatFilter::All,
            search_query: String::new(),
        }
    }
}

impl AppState {
    pub fn navigate(&mut self, section: Section) {
        self.active_section = section;
        self.search_query.clear();
    }
}
