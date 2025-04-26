<script setup lang="ts">
import {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationLast,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev
} from '@/components/ui/pagination'
import { cn } from '@/utils'
</script>

<template>
  <Pagination v-slot="{ page }" :total="100" :sibling-count="1" show-edges :default-page="2">
    <PaginationList v-slot="{ items }" class="flex items-center gap-x-2 justify-center">
      <template v-for="(item, index) in items">
        <PaginationListItem v-if="item.type === 'page'" :key="index" :value="item.value" as-child>
          <button
            :class="
              cn('w-10 h-10 p-0 text-base text-gray03 leading-normal rounded-[6px]', {
                'bg-[#B9B9B926]': item.value === page
              })
            "
          >
            {{ item.value }}
          </button>
        </PaginationListItem>
        <PaginationEllipsis v-else :key="item.type" :index="index" />
      </template>
    </PaginationList>
  </Pagination>
</template>
