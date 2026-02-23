<template>
  <div class="location-list-container">
    <el-card shadow="hover" class="card-container">
      <div slot="header" class="card-header">
        <h3>WMS库位管理</h3>
      </div>

      <!-- 库位列表表格 -->
      <el-table
        v-loading="loading"
        :data="locationList"
        border
        stripe
        style="width: 100%; margin-top: 20px;"
      >
        <el-table-column
          prop="id"
          label="ID"
          width="80"
          align="center"
        />
        <el-table-column
          prop="code"
          label="库位编码"
          width="120"
          align="center"
        />
        <el-table-column
          prop="status"
          label="状态"
          width="100"
          align="center"
        >
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === '0' ? 'success' : 'danger'">
              {{ scope.row.status === '0' ? '空闲' : '占用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="goodsName"
          label="存放商品"
          min-width="150"
          align="center"
        />
        <el-table-column
          label="操作"
          width="180"
          align="center"
        >
          <template slot-scope="scope">
            <!-- 空闲状态显示占用按钮，占用状态显示释放按钮 -->
            <el-button
              v-if="scope.row.status === '0'"
              type="primary"
              size="mini"
              @click="handleOccupy(scope.row)"
            >
              占用
            </el-button>
            <el-button
              v-else
              type="warning"
              size="mini"
              @click="handleRelease(scope.row)"
            >
              释放
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 占用库位弹窗组件 -->
    <location-dialog
      ref="locationDialog"
      @confirm="handleDialogConfirm"
    />
  </div>
</template>

<script>
// 引入弹窗组件
import LocationDialog from '@/components/LocationDialog.vue'
// 引入Vuex辅助函数
import {  mapActions } from 'vuex'

export default {
  name: 'LocationList',
  components: {
    LocationDialog
  },
  data() {
    return {
      // 暂存当前操作的库位数据
      currentLocation: null,
      locationList:[],
      loading:false
    }
  },
  async mounted() {
        this.getList();
  },
  methods: {
    // 映射Vuex中的actions
    ...mapActions('location', ['fetchLocations', 'updateLocationStatus']),
    async getList(){
        this.loading=true;
    // 页面加载时获取库位列表
        var locationList=await this.fetchLocations().catch(err => {
            this.loading=false;
            this.$message.error('获取库位数据失败：' + err.message)
        })
        this.locationList=locationList;
        this.loading=false;
    },
    // 处理占用库位
    handleOccupy(row) {
      this.currentLocation = row
      // 打开弹窗
      this.$refs.locationDialog.open()
    },

    // 处理释放库位
    async handleRelease(row) {
      try {
        await this.updateLocationStatus({
          id: row.id,
          status: '0',
          goodsName: ''
        })
        this.getList();
        this.$message.success('库位释放成功！')
      } catch (err) {
        this.$message.error('库位释放失败：' + err.message)
      }
    },

    // 处理弹窗确认占用
    async handleDialogConfirm(goodsName) {
      if (!this.currentLocation) return
      try {
        await this.updateLocationStatus({
          id: this.currentLocation.id,
          status: '1',
          goodsName
        })
        this.getList();
        this.$message.success('库位占用成功！')
      } catch (err) {
        this.$message.error('库位占用失败：' + err.message)
      }
    }
  }
}
</script>

<style scoped>
.location-list-container {
  padding: 20px;
}
.card-container {
  max-width: 1200px;
  margin: 0 auto;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>