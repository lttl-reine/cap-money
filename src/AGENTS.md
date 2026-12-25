# Quy tắc phát triển React Native trong `src/`

Đọc [AGENTS.md ở thư mục gốc](../AGENTS.md) trước. File này bổ sung quy ước cho mã ứng dụng. Các đường dẫn bên dưới tính từ `src/`, trừ khi có ghi khác.

## Trước khi sửa

1. Tìm màn hình gần nhất có cùng hành vi. Đọc route, screen, hook, service và test liên quan trước khi quyết định sửa ở đâu.
2. Kiểm tra `components/ui/`, `theme/`, `utils/` và `messages.ts` trước khi tạo component, màu, hàm hoặc bản dịch mới.
3. Giữ phạm vi thay đổi theo yêu cầu. Khi làm UI theo ảnh mẫu, dùng dữ liệu thật và theme hiện tại. Không chép tên, số tiền, ngày hay chiều cao màn hình từ ảnh vào ứng dụng.
4. Giữ nguyên các thay đổi người dùng đang làm. Không đổi tên hoặc định dạng lại hàng loạt file chỉ để áp dụng quy ước mới.

## Đặt code ở đâu?

| Đường dẫn | Trách nhiệm |
|---|---|
| `app/` | Route của Expo Router, layout, đọc và kiểm tra params, kết nối màn hình với điều hướng. |
| `features/<feature>/*-screen.tsx` | Bố cục màn hình, phối hợp các phần UI, xử lý trạng thái hiển thị. |
| `features/<feature>/components/` | Component gắn với nghiệp vụ của feature, ví dụ `budget-row.tsx`. |
| `features/<feature>/hooks/` | Query, mutation, trạng thái hoặc hành vi có vòng đời React. |
| `features/<feature>/services/` | Đọc, ghi, chuyển đổi dữ liệu từ Firestore, Storage hoặc API. |
| `features/<feature>/utils/`, `types/`, `constants/` | Hàm thuần, kiểu dữ liệu, hằng số riêng của feature. |
| `components/ui/` | UI dùng chung, độc lập với nghiệp vụ, ví dụ Button, Chip, ProgressBar. |
| `hooks/`, `utils/` | Hook và hàm thuần dùng chung giữa các feature. |
| `lib/query/`, `services/firebase/`, `config/` | Query client, query keys, kết nối Firebase và cấu hình dùng chung. |
| `theme/`, `global.css` | Token màu, bảng màu người dùng chọn, theme provider và cấu hình kiểu toàn cục. |
| `language.tsx`, `messages.ts` | Ngôn ngữ đang chọn, hàm dịch và từ điển Anh–Việt. |
| `../tests/*.test.mjs` | Test chạy bằng Node cho logic độc lập với giao diện. |

Chỉ tạo thư mục khi có file cần đặt vào đó. Giữ route mỏng. Luồng điển hình là `route → screen → hook → service`. Route có thể gọi hook để cấp dữ liệu cho screen thuần hiển thị. Chọn một nơi quản lý dữ liệu cho mỗi màn hình.

## TypeScript và cách đặt tên

- Dùng `.tsx` khi có JSX, `.ts` cho phần còn lại. Khai báo kiểu props, dùng `import type` và thu hẹp kiểu `unknown` tại nơi nhận dữ liệu ngoài. Tránh `any`, ép kiểu chỉ để hết lỗi và sao chép kiểu domain.
- File mới dùng kebab-case như `budget-row.tsx`, `use-budgets.ts`, `budget-service.ts`. Giữ tên đặc biệt của Expo Router như `_layout.tsx`, `[id].tsx`.
- Component dùng PascalCase, hook dùng `useX`, hàm xử lý dùng `handleX`, callback prop dùng `onX`. Boolean dùng `is`, `has`, `can` hoặc `should`. Giữ nguyên tên trường trong dữ liệu đã lưu.
- Dùng alias `@/` khi đi qua nhiều thư mục. Dùng đường dẫn tương đối ngắn trong cùng feature. Tránh chuỗi `../../../`.
- Ưu tiên function component, destructure props và đặt giá trị mặc định ngay trong tham số. Dùng named export cho hook và UI dùng chung, default export cho route. Khi sửa file cũ, theo cách viết hiện có.

## Khi nào tách component?

| Tình huống | Cách xử lý |
|---|---|
| Vài dòng JSX chỉ xuất hiện một lần, đọc liền mạch với phần cha | Giữ trong component cha. |
| Một khối có tên rõ ràng, có tương tác riêng, nhiều nhánh hiển thị hoặc làm khó đọc luồng chính | Tách component riêng trong feature, kể cả khi mới dùng một lần. |
| Nhiều màn hình cùng hiển thị một nghiệp vụ | Dùng chung component của feature sở hữu nghiệp vụ đó. |
| Hai feature cần cùng một hành vi UI và chỉ khác dữ liệu, nhãn, icon hoặc màu | Kiểm tra component có sẵn, rồi mới cân nhắc mở rộng variant hoặc đưa vào `components/ui/`. |
| Nhiều nơi lặp logic nhưng JSX khác nhau | Tách hàm thuần nếu chỉ tính toán. Tách hook nếu cần state, effect hoặc query. |

- Mỗi file nên có một component chính. Component phụ nhỏ có thể đặt cùng file. Không dùng số dòng làm tiêu chí duy nhất.
- Giữ state ở nơi gần nhất cần dùng. Nếu nhiều component cần cùng một giá trị, đưa nó lên cha chung. Truyền dữ liệu và callback cần thiết, tránh truyền toàn bộ query hoặc navigation object xuống từng hàng.
- Ví dụ trong Budget, `BudgetRow` hiển thị ngân sách, `BudgetPin` và `BudgetDelete` quản lý thao tác riêng. `ProgressBar` chỉ cần biết tiến độ và màu. Công thức tính chi tiêu nằm trong `features/budget/utils/` để Calendar và Budget dùng chung.

## Tailwind và NativeWind

- Dùng `className` cho bố cục tĩnh, khoảng cách, kích thước, bo góc, viền và typography. Ưu tiên thang có sẵn như `px-4`, `gap-3`, `rounded-2xl`, `text-sm`. Dùng giá trị tùy chỉnh khi thiết kế hoặc API thực sự cần.
- Dùng `style` cho token theme, dữ liệu động, kích thước đo được, safe area, animation hoặc component native yêu cầu style. Dùng `StyleSheet` cho nhóm style native dùng lại nhiều lần. Tránh khai báo cùng một thuộc tính ở cả `style` và `className`.
- Ghép class qua `cn` từ `@/utils/cn`. Viết đầy đủ từng class để Tailwind quét được. Dùng `isActive ? 'font-bold' : 'font-medium'`, tránh `'font-' + weight`. Với nhiều variant, tạo bảng ánh xạ có kiểu như `components/ui/button.tsx`.
- Kiểm tra component bên thứ ba có nhận `className` hay không. Ví dụ `CameraView` dùng `style={StyleSheet.absoluteFill}` trong cha có kích thước xác định.
- Đặt khoảng cách giữa các phần ở container cha bằng `gap` hoặc padding. Tránh ép margin bên ngoài trong component dùng chung. Với ScrollView hoặc FlatList, đặt khoảng đệm phần nội dung ở `contentContainerStyle` hoặc `contentContainerClassName`.

## Màu và theme

Lấy `const { theme } = useTheme()` từ `@/theme/theme-provider`. Chọn token theo vai trò của phần tử.

| Thành phần | Token nên dùng |
|---|---|
| Nền màn hình, thẻ, vùng nhấn mạnh | `background`, `surface`, `surfaceStrong` |
| Tiêu đề, nội dung phụ, placeholder | `text`, `textMuted`, `mutedForeground` |
| Nút chính và chữ hoặc icon bên trong | `primary` và `primaryForeground` |
| Nền chọn nhẹ và biểu tượng | `primarySoft` và `primary` |
| Viền thường và khi nhập liệu | `border`, `borderFocus` |
| Thu nhập, chi tiêu, cảnh báo | `success`, `danger`, `warning` và các nền `*Soft` tương ứng |

- Không rải mã hex, `text-black`, `bg-white` hoặc điều kiện light/dark trong từng màn hình. Nếu thiếu token, bổ sung cùng một vai trò cho cả hai theme trong `theme/colors.ts`. Kiểm tra nơi khác đang dùng trước khi sửa token chung.
- Màu do người dùng chọn cho tài khoản, danh mục hay ngân sách lấy từ dữ liệu. Dùng `theme/color-palette.ts` cho bộ chọn màu và `utils/color.ts` khi cần chuẩn hóa. Giữ màu thương hiệu hoặc lớp phủ camera khi có lý do cụ thể.
- Kiểm tra độ tương phản chữ và icon ở trạng thái thường, chọn, nhấn, vô hiệu hóa và lỗi. Dùng thêm dấu cộng/trừ, nhãn hoặc dấu chọn để diễn đạt ý nghĩa khi màu khó phân biệt.

### Ví dụ một component trong feature

```tsx
import { Pressable, Text } from 'react-native';
import { useLanguage } from '@/language';
import { useTheme } from '@/theme/theme-provider';
import { cn } from '@/utils/cn';

type BudgetPinButtonProps = {
    isPinned: boolean;
    isSaving?: boolean;
    onToggle: () => void;
};

export function BudgetPinButton({ isPinned, isSaving = false, onToggle }: BudgetPinButtonProps) {
    const { t } = useLanguage();
    const { theme } = useTheme();

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: isSaving, busy: isSaving }}
            disabled={isSaving}
            onPress={onToggle}
            className={cn('min-h-12 justify-center rounded-xl px-4', isSaving && 'opacity-50')}
            style={{ backgroundColor: isPinned ? theme.primary : theme.primarySoft }}
        >
            <Text className="font-semibold"
                style={{ color: isPinned ? theme.primaryForeground : theme.primary }}>
                {t(isPinned ? 'Unpin' : 'Pin')}
            </Text>
        </Pressable>
    );
}
```

Ví dụ minh họa cách chia props và style. Khi sửa luồng ghim thật, dùng lại `features/budget/components/budget-pin.tsx`.

## UI trên thiết bị

- Ưu tiên `Button`, `IconButton`, `Input`, `Chip`, `SegmentedControl`, `FloatingButton` và `AppIcon` trong `components/ui/`. Kiểm tra tên icon từ dữ liệu bằng `isValidIcon` và có icon dự phòng.
- Dùng `SafeAreaView` hoặc `useSafeAreaInsets` từ `react-native-safe-area-context`. Mỗi cạnh chỉ nên có một nơi xử lý inset. Tab bar đã tính cạnh dưới. Kiểm tra riêng modal, camera, menu và nút cố định ngoài tab.
- Chừa khoảng cuộn cuối danh sách để nút nổi không che hàng cuối. Thử bàn phím mở, Android ba phím, điều hướng cử chỉ và màn hình hẹp. Tránh chiều cao cố định cho vùng chứa văn bản dài.
- Dùng `FlatList` cho danh sách dài, khóa theo ID ổn định. Tránh lồng danh sách ảo trong ScrollView cùng chiều. Chỉ thêm memo hóa khi có phép tính tốn kém hoặc nhu cầu giữ tham chiếu ổn định.
- Dùng ref cho focus, đo vị trí, cuộn và camera. Dọn listener, timer và tài nguyên khi màn hình ngừng sử dụng. Không dùng DOM API trong UI native.
- Nút chỉ có icon cần nhãn dịch được, role phù hợp và vùng chạm đủ rộng. Khi cần định danh tự động, dùng `testID` ổn định như `budget-create-button` hoặc `budget-<id>-pin`. Tránh index, tên người dùng và chuỗi đã dịch.

## Dữ liệu, hook và service

- Dùng state cục bộ cho form, modal, bộ lọc. Dùng TanStack Query cho dữ liệu từ server. Tránh sao chép kết quả query vào state, trừ bản nháp có chủ đích khi chỉnh sửa.
- Dùng `queryKeys` từ `lib/query/query-keys.ts` và cùng một `backupId` cho key và service. Đưa các tham số làm thay đổi dữ liệu lấy từ server vào key. Tham khảo `features/account/hooks/use-accounts.ts`.
- Component hiển thị không gọi trực tiếp Firestore. Service nhận tham số rõ ràng, trả kết quả hoặc ném lỗi. Hook xử lý cache. UI hiển thị lỗi đã dịch và chỉ đóng form khi lưu thành công.
- Chặn gửi lặp khi mutation đang chạy. Cập nhật hoặc invalidate các query liên quan, gồm danh sách và chi tiết. Nếu dùng optimistic update, có phương án khôi phục khi thất bại.
- Phân biệt lần tải đầu, danh sách rỗng, lỗi và làm mới. Dùng `QueryState` khi chưa có dữ liệu, giữ nội dung cũ lúc refresh và dùng `RefreshNotice` khi làm mới lỗi. Gắn `usePullToRefresh` lên vùng cuộn dọc chính nếu màn hình hỗ trợ.
- Dùng `utils/route-params.ts` để kiểm tra tham số phù hợp. Điều hướng bằng ID và lấy bản ghi hiện tại từ query. Xử lý trường hợp bản ghi đã bị xóa.
- Giữ kiểm tra quyền truy cập trong `features/auth/backup-gate.tsx` và Firebase Rules. Không dùng ID công khai để chứng minh quyền sở hữu. Không đưa token, dữ liệu tài chính hoặc nội dung `.env` vào log và test.

## Ngôn ngữ và dữ liệu người dùng

- Dùng `const { t, locale } = useLanguage()` từ `@/language` cho UI, placeholder, lỗi, xác nhận và nhãn trợ năng. Chỉ lấy trường cần dùng.
- Tìm câu tiếng Anh trong `messages.ts` trước. Nếu cần thêm, dùng câu tiếng Anh làm khóa, bản tiếng Việt làm giá trị. Giữ cùng placeholder `{name}`. Dịch cả câu để ngôn ngữ có thể thay đổi trật tự từ.
- Ví dụ `t('Delete “{name}”?', { name: budget.name })`. Không gọi `t(budget.name)`. Giữ nguyên tên tài khoản, ngân sách, danh mục, người liên quan và ghi chú. Chỉ dịch nhãn hiển thị của enum.
- Dùng helper ngày và tiền trong `utils/`. Giữ giá trị số và ngày ở dạng dữ liệu gốc cho đến khi hiển thị. Đổi ngôn ngữ không được ghi lại bản ghi người dùng.

## Quy tắc riêng của Cap Money

- Hiển thị số dư từ `initialBalance`. Tổng số dư chỉ gồm tài khoản có `includeInTotal`. Chuyển tiền phải cập nhật cả hai số dư và tạo bản ghi trong cùng một thao tác Firestore nguyên tử.
- Ngân sách bao gồm toàn bộ ngày kết thúc theo giờ địa phương. Dùng chung hàm tính giữa danh sách, chi tiết và ngân sách đã ghim.
- Dư nợ gốc tính từ `principalAmount - paidAmount`. Số dư vay ròng bằng tiền cho vay còn lại trừ tiền đi vay và trả góp còn lại.
- Khi áp dụng tài liệu cho dự án khác, thay phần này bằng quy tắc nghiệp vụ của dự án đó và đối chiếu lại đường dẫn, công nghệ, token, lệnh kiểm tra.

## Trước khi hoàn tất

- Chạy `npx tsc --noEmit`, `npx expo lint` và `npm test` tại thư mục gốc. Thêm test cho logic mới, trường hợp biên hoặc lỗi vừa sửa.
- Với UI, kiểm tra các trạng thái liên quan ở cả hai theme, tiếng Anh và tiếng Việt. Thử tên dài, số tiền lớn, dữ liệu rỗng và thao tác liên tiếp khi phù hợp.
- Xem lại diff để phát hiện thay đổi ngoài phạm vi. Báo rõ phần đã kiểm tra, lỗi còn lại và phần chưa thử trên thiết bị. Không coi lint hoặc typecheck là bằng chứng giao diện hiển thị đúng.
