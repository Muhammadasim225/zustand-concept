import { persist } from "zustand/middleware";
import {create} from "zustand"

const useSettingStore=create(
    persist((set)=>({
        theme: 'light' || 'dark',
        language: 'urdu',
        fontSize: 16,
        notificationEnabled: true,

        setTheme: (theme)=>set({theme}),
        setLanguage:(lan)=>set({language:lan}),
        setFontSize:(size)=>set({fontSize:size}),
        setNotificationToggled:()=>set((state)=>({notificationEnabled:!state.notificationEnabled})),


    })),
    {
        name:'user-settings',
        partialize:(state)=>({
            theme:state.theme,
            language:state.language
        })
    }
    
)

export default useSettingStore;